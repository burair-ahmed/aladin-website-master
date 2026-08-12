from __future__ import annotations

import hashlib
import json
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage


ROOT = Path(__file__).resolve().parents[1]
SOURCE_DIR = ROOT / "public" / "assets" / "aladin-foods" / "products"
OUTPUT_DIR = SOURCE_DIR / "derived"
SAFE_MARGIN = 32


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest().upper()


def edge_connected_white(rgb: np.ndarray) -> np.ndarray:
    minimum = rgb.min(axis=2)
    maximum = rgb.max(axis=2)
    neutral_white = (minimum >= 236) & ((maximum - minimum) <= 14)
    labels, _ = ndimage.label(neutral_white)
    edge_labels = np.unique(
        np.concatenate((labels[0], labels[-1], labels[:, 0], labels[:, -1]))
    )
    edge_labels = edge_labels[edge_labels != 0]
    return np.isin(labels, edge_labels)


def blue_badge_candidate(rgb: np.ndarray) -> bool:
    height, width, _ = rgb.shape
    blue = (
        (rgb[:, :, 2] >= 120)
        & (rgb[:, :, 2] >= rgb[:, :, 0] * 1.25)
        & (rgb[:, :, 2] >= rgb[:, :, 1] * 1.12)
    )
    edge_region = np.zeros((height, width), dtype=bool)
    edge_region[: height // 4, :] = True
    edge_region[:, : width // 4] = True
    edge_region[:, -width // 4 :] = True
    labels, count = ndimage.label(blue & edge_region)
    for label in range(1, count + 1):
        ys, xs = np.where(labels == label)
        if len(xs) >= 500 and (xs.max() - xs.min()) >= 18 and (ys.max() - ys.min()) >= 18:
            return True
    return False


def process(source: Path) -> dict[str, object]:
    with Image.open(source) as image:
        rgb_image = image.convert("RGB")
    rgb = np.asarray(rgb_image)
    background = edge_connected_white(rgb)
    alpha = np.where(background, 0, 255).astype(np.uint8)

    ys, xs = np.where(alpha > 0)
    if not len(xs) or not len(ys):
        raise RuntimeError(f"No foreground detected for {source.name}")

    foreground_box = (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)
    rgba = np.dstack((rgb, alpha))
    cropped = Image.fromarray(rgba, "RGBA").crop(foreground_box)
    canvas = Image.new(
        "RGBA",
        (cropped.width + SAFE_MARGIN * 2, cropped.height + SAFE_MARGIN * 2),
        (0, 0, 0, 0),
    )
    canvas.alpha_composite(cropped, (SAFE_MARGIN, SAFE_MARGIN))

    target = OUTPUT_DIR / f"{source.stem}.webp"
    canvas.save(target, format="WEBP", quality=92, method=6, exact=True)

    with Image.open(target) as derived:
        derived_rgba = np.asarray(derived.convert("RGBA"))
    derived_alpha = derived_rgba[:, :, 3]
    derived_ys, derived_xs = np.where(derived_alpha > 0)
    margins = {
        "left": int(derived_xs.min()),
        "top": int(derived_ys.min()),
        "right": int(derived.width - 1 - derived_xs.max()),
        "bottom": int(derived.height - 1 - derived_ys.max()),
    }

    if min(margins.values()) < SAFE_MARGIN:
        raise RuntimeError(f"Safe margin failed for {source.name}: {margins}")
    if derived.width < 500 or derived.height < 700:
        raise RuntimeError(f"Derived resolution too small for {source.name}")
    if derived_alpha.max() != 255 or derived_alpha.min() != 0:
        raise RuntimeError(f"Transparency validation failed for {source.name}")

    original_aspect = (foreground_box[2] - foreground_box[0]) / (foreground_box[3] - foreground_box[1])
    derived_aspect = cropped.width / cropped.height
    if abs(original_aspect - derived_aspect) > 0.0001:
        raise RuntimeError(f"Aspect ratio changed for {source.name}")

    return {
        "product": source.stem,
        "status": "transparent-webp",
        "original": f"/assets/aladin-foods/products/{source.name}",
        "derived": f"/assets/aladin-foods/products/derived/{target.name}",
        "originalDimensions": [rgb_image.width, rgb_image.height],
        "foregroundBox": list(foreground_box),
        "derivedDimensions": [derived.width, derived.height],
        "safeMargins": margins,
        "originalBytes": source.stat().st_size,
        "derivedBytes": target.stat().st_size,
        "originalSha256": sha256(source),
        "derivedSha256": sha256(target),
        "transparentPixelRatio": round(float((derived_alpha == 0).mean()), 4),
        "blueBadgeCandidate": blue_badge_candidate(rgb),
    }


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    sources = sorted(SOURCE_DIR.glob("*.jpg"))
    if len(sources) != 11:
        raise RuntimeError(f"Expected 11 originals, found {len(sources)}")

    results = [process(source) for source in sources]
    if len({item["derivedSha256"] for item in results}) != len(results):
        raise RuntimeError("Duplicate derived images detected")

    summary = {
        "productsProcessed": len(results),
        "originalBytes": sum(int(item["originalBytes"]) for item in results),
        "derivedBytes": sum(int(item["derivedBytes"]) for item in results),
        "products": results,
    }
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
