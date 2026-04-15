#!/usr/bin/env python3
"""
Generate Android app icons from a source image
Usage: python3 generate-icon.py source-512x512.png
"""

import sys
import os
from PIL import Image

# Android icon sizes
ICON_SIZES = {
    'mipmap-mdpi': 48,
    'mipmap-hdpi': 72,
    'mipmap-xhdpi': 96,
    'mipmap-xxhdpi': 144,
    'mipmap-xxxhdpi': 192,
    'play-store': 512  # For Google Play listing
}

def generate_icons(source_path):
    """Generate all icon sizes from source image"""
    
    # Check if source exists
    if not os.path.exists(source_path):
        print(f"❌ Error: Source file not found: {source_path}")
        return False
    
    # Load source image
    try:
        source = Image.open(source_path)
    except Exception as e:
        print(f"❌ Error loading image: {e}")
        return False
    
    # Verify size
    if source.size != (512, 512):
        print(f"⚠️  Warning: Source is {source.size[0]}x{source.size[1]}, expected 512x512")
        print("   Resizing to 512x512...")
        source = source.resize((512, 512), Image.Resampling.LANCZOS)
    
    # Create output directories
    base_path = "android/app/src/main/res"
    os.makedirs(base_path, exist_ok=True)
    
    generated = []
    
    for folder, size in ICON_SIZES.items():
        if folder == 'play-store':
            # Save to root for Play Store
            output_path = "play-store-icon.png"
        else:
            # Save to Android resources
            folder_path = os.path.join(base_path, folder)
            os.makedirs(folder_path, exist_ok=True)
            output_path = os.path.join(folder_path, "ic_launcher.png")
        
        # Resize image
        resized = source.resize((size, size), Image.Resampling.LANCZOS)
        
        # Save as PNG
        resized.save(output_path, "PNG")
        generated.append((output_path, size))
    
    # Print results
    print("\n✅ Generated icons:")
    print("-" * 50)
    for path, size in generated:
        print(f"  {size}x{size:<4} → {path}")
    print("-" * 50)
    
    return True

def generate_simple_icon():
    """Generate a simple 2048-style icon if no source provided"""
    
    print("🎨 No source icon provided. Generating simple 2048 icon...")
    
    # Create 512x512 image
    size = 512
    img = Image.new('RGB', (size, size), '#faf8ef')  # Game background color
    
    # Draw a "2048" tile
    from PIL import ImageDraw, ImageFont
    
    draw = ImageDraw.Draw(img)
    
    # Draw tile background (2048 tile color)
    margin = 80
    tile_color = '#edc22e'  # 2048 tile color
    draw.rounded_rectangle(
        [margin, margin, size - margin, size - margin],
        radius=30,
        fill=tile_color
    )
    
    # Add shadow
    shadow_color = '#d4a828'
    for i in range(5):
        offset = i + 1
        alpha = 20 - i * 3
        draw.rounded_rectangle(
            [margin + offset, margin + offset, size - margin + offset, size - margin + offset],
            radius=30,
            fill=(212, 168, 40)
        )
    
    # Draw text
    text_color = '#f9f6f2'
    
    # Try to use a nice font, fall back to default
    try:
        # Try system fonts
        font_paths = [
            "/System/Library/Fonts/Helvetica.ttc",
            "/System/Library/Fonts/HelveticaNeue.ttc",
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
            "/Windows/Fonts/arial.ttf"
        ]
        
        font = None
        for path in font_paths:
            if os.path.exists(path):
                try:
                    font = ImageFont.truetype(path, 140)
                    break
                except:
                    pass
        
        if font is None:
            font = ImageFont.load_default()
    except:
        font = ImageFont.load_default()
    
    # Center text
    text = "2048"
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    
    x = (size - text_width) // 2
    y = (size - text_height) // 2 - 10
    
    draw.text((x, y), text, font=font, fill=text_color)
    
    # Save source icon
    source_path = "icon-512.png"
    img.save(source_path, "PNG")
    print(f"✅ Created {source_path}")
    
    return source_path

def main():
    print("🎮 2048 Game - Icon Generator")
    print("=" * 50)
    
    # Check dependencies
    try:
        from PIL import Image, ImageDraw, ImageFont
    except ImportError:
        print("❌ Error: Pillow library not installed")
        print("   Install with: pip3 install Pillow")
        sys.exit(1)
    
    # Get source path
    if len(sys.argv) > 1:
        source_path = sys.argv[1]
    else:
        # Check if icon-512.png exists
        if os.path.exists("icon-512.png"):
            source_path = "icon-512.png"
            print(f"✓ Using existing {source_path}")
        else:
            # Generate simple icon
            source_path = generate_simple_icon()
    
    # Generate all sizes
    if generate_icons(source_path):
        print("\n✅ All icons generated successfully!")
        print("\nNext steps:")
        print("  1. Review the generated icons")
        print("  2. Run './build-android.sh' to build your app")
        print("  3. Upload to Google Play Store")
    else:
        print("\n❌ Failed to generate icons")
        sys.exit(1)

if __name__ == "__main__":
    main()
