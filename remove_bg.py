from rembg import remove, new_session
from PIL import Image
import os

input_path = 'public/photo.jpg'
output_path = 'public/photo-nobg.png'

if os.path.exists(input_path):
    print("Removing background using u2net model...")
    session = new_session("u2net")
    input_image = Image.open(input_path)
    output_image = remove(input_image, session=session)
    output_image.save(output_path)
    print("SUCCESS: Background removed! Saved to", output_path)
else:
    print("Error: Input file not found at", input_path)
