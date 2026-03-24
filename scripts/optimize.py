import os
import sys
import subprocess

def install_and_import(package):
    try:
        import PIL
        from PIL import Image
    except ImportError:
        print(f"PIL not found, installing {package}...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", package])
        import PIL
        from PIL import Image
    return Image

Image = install_and_import('Pillow')

input_dir = r"C:\Users\hoist\OneDrive\Desktop\ティユヌ personal\software projects\hoist_soji_web\photos"
output_dir = r"C:\Users\hoist\OneDrive\Desktop\ティユヌ personal\software projects\hoist_soji_web\assets\images"

os.makedirs(output_dir, exist_ok=True)

logo_dir = r"C:\Users\hoist\OneDrive\Desktop\ティユヌ personal\software projects\hoist_soji_web\logo"

# Photo mapping
image_map = {
    # Expertise cards
    "exp_mfg": ("crane manufacutering.webp", 800),
    "exp_insp": ("inspection a hoist.jpg", 800),
    "exp_maint": ("hoist maintance.jpg", 800),
    # Bento Box
    "bento_overhead": ("double hoist overhead crane.jpg", 1200),
    "bento_jib": ("Wall-Travelling-Jib-Image-1-scaled.jpg", 800),
    "bento_hoist": ("chain block.png", 1200),
    # Other
    "sales_person": ("sales japernese person.webp", 1200),
    "installing": ("installing hoist.jpg", 1200),
    "overhead_insp": ("overhead crane inspection.jpg", 1200),
}

# Logo mapping
logo_map = {
    "nav_logo": ("hoist soji logo.png", 400),
    "logo_hitachi": ("hitachi-1-logo-png-transparent.png", 400),
    "logo_aktio": ("icon_aktio.png", 400),
    "logo_kamiuchi": ("kamiuchi logo.jpg", 400),
    "logo_kito": ("kito-corporation-logo-.png", 400),
    "logo_mitsubishi": ("mitsubishi_PNG106.png", 400),
    "logo_nipponhoist": ("nipponhoist_logo.png", 400),
}

print(f"Starting image optimization...")

def process_images(mapping, in_dir, out_dir, preserve_alpha=False):
    for out_name, (filename, max_width) in mapping.items():
        input_path = os.path.join(in_dir, filename)
        output_path = os.path.join(out_dir, f"{out_name}.webp")
        if os.path.exists(input_path):
            try:
                with Image.open(input_path) as img:
                    width_percent = (max_width / float(img.size[0]))
                    new_height = int((float(img.size[1]) * float(width_percent)))
                    if img.size[0] > max_width:
                        img = img.resize((max_width, new_height), Image.Resampling.LANCZOS)
                    
                    if preserve_alpha and img.mode in ('RGBA', 'LA', 'P'):
                        img = img.convert("RGBA")
                        img.save(output_path, "WEBP", quality=100, lossless=True)
                    else:
                        if img.mode != "RGB":
                            img = img.convert("RGB")
                        img.save(output_path, "WEBP", quality=80)
                    print(f"Optimized and saved: {out_name}.webp")
            except Exception as e:
                print(f"Error processing {filename}: {e}")
        else:
            print(f"Source file not found: {filename}")

process_images(image_map, input_dir, output_dir, preserve_alpha=False)
process_images(logo_map, logo_dir, output_dir, preserve_alpha=True)

print("Optimization complete!")
