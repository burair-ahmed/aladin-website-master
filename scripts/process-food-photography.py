from __future__ import annotations

import argparse
import hashlib
import io
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from PIL import Image, ImageCms, ImageOps, features


ROOT = Path(__file__).resolve().parents[1]
SOURCE_DIR = ROOT / "asset-sources" / "tanveer-food-photography"
MANIFEST_PATH = SOURCE_DIR / "assets.json"
OUTPUT_DIR = ROOT / "public" / "assets" / "food-photography"
OUTPUT_MANIFEST = OUTPUT_DIR / "manifest.json"
SUPPORTED_EXTENSIONS = {".tif", ".tiff", ".jpg", ".jpeg", ".png"}
MAX_WIDTH = 1600
SLUG_PATTERN = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")


def sha256_bytes(value: bytes) -> str:
    return hashlib.sha256(value).hexdigest()


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def load_manifest() -> dict[str, Any]:
    with MANIFEST_PATH.open("r", encoding="utf-8") as stream:
        manifest = json.load(stream)

    entries = manifest.get("assets")
    if not isinstance(entries, list) or not entries:
        raise RuntimeError("assets.json must contain a non-empty assets array")

    slugs: set[str] = set()
    for entry in entries:
        required = {"source", "slug", "dish", "section", "alt", "position"}
        missing = required.difference(entry)
        if missing:
            raise RuntimeError(f"Manifest entry is missing: {', '.join(sorted(missing))}")
        if not SLUG_PATTERN.fullmatch(entry["slug"]):
            raise RuntimeError(f"Invalid slug: {entry['slug']}")
        if entry["slug"] in slugs:
            raise RuntimeError(f"Duplicate slug: {entry['slug']}")
        slugs.add(entry["slug"])

        source = SOURCE_DIR / entry["source"]
        if source.suffix.lower() not in SUPPORTED_EXTENSIONS:
            raise RuntimeError(f"Unsupported source format: {source.name}")
        if not source.is_file():
            raise FileNotFoundError(f"Missing source master: {source}")

    return manifest


def convert_to_srgb(image: Image.Image) -> Image.Image:
    icc_bytes = image.info.get("icc_profile")
    if icc_bytes:
        try:
            source_profile = ImageCms.ImageCmsProfile(io.BytesIO(icc_bytes))
            target_profile = ImageCms.createProfile("sRGB")
            output_mode = "RGBA" if image.mode in {"RGBA", "LA"} else "RGB"
            return ImageCms.profileToProfile(
                image,
                source_profile,
                target_profile,
                outputMode=output_mode,
            )
        except (ImageCms.PyCMSError, OSError, ValueError):
            pass
    return image.convert("RGBA" if image.mode in {"RGBA", "LA"} else "RGB")


def prepare_source(path: Path) -> tuple[Image.Image, dict[str, Any]]:
    with Image.open(path) as opened:
        opened.seek(0)
        frame_count = getattr(opened, "n_frames", 1)
        source_mode = opened.mode
        source_dimensions = [opened.width, opened.height]
        image = ImageOps.exif_transpose(opened).copy()

    image = convert_to_srgb(image)
    if image.width > MAX_WIDTH:
        height = round(image.height * MAX_WIDTH / image.width)
        image = image.resize((MAX_WIDTH, height), Image.Resampling.LANCZOS)

    return image, {
        "sourceDimensions": source_dimensions,
        "sourceMode": source_mode,
        "sourceFrames": frame_count,
        "outputDimensions": [image.width, image.height],
    }


def encode(image: Image.Image, format_name: str) -> bytes:
    buffer = io.BytesIO()
    save_image = image.convert("RGB") if image.mode != "RGB" else image
    if format_name == "WEBP":
        save_image.save(buffer, "WEBP", quality=84, method=6)
    elif format_name == "AVIF":
        save_image.save(buffer, "AVIF", quality=62, speed=6)
    else:
        raise ValueError(format_name)
    return buffer.getvalue()


def process_entry(entry: dict[str, str]) -> dict[str, Any]:
    source = SOURCE_DIR / entry["source"]
    image, details = prepare_source(source)
    outputs: dict[str, Any] = {}

    for extension, format_name in (("webp", "WEBP"), ("avif", "AVIF")):
        encoded = encode(image, format_name)
        target = OUTPUT_DIR / f"{entry['slug']}.{extension}"
        target.write_bytes(encoded)
        outputs[extension] = {
            "path": f"/assets/food-photography/{target.name}",
            "bytes": len(encoded),
            "sha256": sha256_bytes(encoded),
        }

    return {
        **entry,
        "sourceSha256": sha256_file(source),
        "sourceBytes": source.stat().st_size,
        **details,
        "outputs": outputs,
    }


def build() -> None:
    if not features.check("webp") or not features.check("avif") or not features.check("libtiff"):
        raise RuntimeError("Pillow must include WebP, AVIF and libtiff support")

    manifest = load_manifest()
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    assets = [process_entry(entry) for entry in manifest["assets"]]
    output = {
        "version": manifest["version"],
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "processor": f"Pillow {Image.__version__}",
        "colourSpace": "sRGB",
        "maxWidth": MAX_WIDTH,
        "assets": assets,
    }
    OUTPUT_MANIFEST.write_text(json.dumps(output, indent=2) + "\n", encoding="utf-8")
    original_bytes = sum(item["sourceBytes"] for item in assets)
    output_bytes = sum(
        derivative["bytes"]
        for item in assets
        for derivative in item["outputs"].values()
    )
    print(f"Processed {len(assets)} food photographs")
    print(f"Sources: {original_bytes:,} bytes; derivatives: {output_bytes:,} bytes")
    print(OUTPUT_MANIFEST)


def check() -> None:
    manifest = load_manifest()
    if not OUTPUT_MANIFEST.is_file():
        raise RuntimeError("Generated manifest is missing; run pnpm assets:food")
    generated = json.loads(OUTPUT_MANIFEST.read_text(encoding="utf-8"))
    by_slug = {item["slug"]: item for item in generated.get("assets", [])}

    failures: list[str] = []
    for entry in manifest["assets"]:
        item = by_slug.get(entry["slug"])
        source = SOURCE_DIR / entry["source"]
        if not item:
            failures.append(f"missing generated entry: {entry['slug']}")
            continue
        for field in ("source", "dish", "section", "alt", "position"):
            if item.get(field) != entry[field]:
                failures.append(f"manifest field changed ({field}): {entry['slug']}")
        if item.get("sourceSha256") != sha256_file(source):
            failures.append(f"source changed: {entry['slug']}")
        for extension in ("webp", "avif"):
            target = OUTPUT_DIR / f"{entry['slug']}.{extension}"
            expected = item.get("outputs", {}).get(extension, {}).get("sha256")
            if not target.is_file():
                failures.append(f"missing derivative: {target.name}")
            elif expected != sha256_file(target):
                failures.append(f"stale derivative: {target.name}")

    if failures:
        raise RuntimeError("Asset verification failed:\n- " + "\n- ".join(failures))
    print(f"Verified {len(manifest['assets'])} source masters and their AVIF/WebP derivatives")


def main() -> None:
    parser = argparse.ArgumentParser(description="Build web derivatives from Tanveer food-photography masters")
    parser.add_argument("--check", action="store_true", help="Verify generated files match their sources")
    args = parser.parse_args()
    check() if args.check else build()


if __name__ == "__main__":
    try:
        main()
    except Exception as error:
        print(f"error: {error}", file=sys.stderr)
        raise SystemExit(1) from error
