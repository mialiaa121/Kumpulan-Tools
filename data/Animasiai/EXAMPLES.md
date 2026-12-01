# EXAMPLES — FORMAT ACUAN OUTPUT

Contoh berikut memperlihatkan gaya penulisan yang harus ditiru: deskripsi karakter, prompt gambar berupa paragraf, prompt video berupa paragraf animasi, serta dialog terpisah.

## 1. Contoh Character Reference
**KARAKTER — Tetes**

Generate gambar ini dulu sebagai referensi karakter. Gunakan di setiap adegan yang ada tokoh Tetes.

Flow: Characters → New character → tempel → klik panah → klik pensil, ganti nama jadi Tetes

```text
3D Pixar animation style. Character reference of Tetes: single character, full body from head to shoes, standing straight and facing the camera, arms relaxed, cheerful curious smile. A cute anthropomorphic water droplet character with a translucent turquoise-blue teardrop-shaped body, large sparkling dark blue eyes, tiny curved nose, expressive eyebrows, and a friendly smiling mouth, wearing tiny white gloves and small blue water-themed sneakers. Centered with clear space above the head and below the feet, seamless plain light grey background, soft even studio light, sharp detail, clean consistent anatomy. Only one character. No text, no watermark.
```

## 2. Contoh Scene
**ADEGAN 1 — AWAL PETUALANGAN**

Durasi estimasi: 10 detik  
Mood: Ceria dan penuh rasa penasaran  
Tokoh: Tetes

**Visual Singkat:**  
Tetes berdiri di atas permukaan danau yang berkilauan. Matahari pagi mulai bersinar terang dan membuat tubuh Tetes terasa hangat.

**Dialog:**
Tetes: "Wah, matahari mulai bersinar terang!"
Tetes: "Tubuhku terasa makin hangat nih!"

**PROMPT GAMBAR:**

Flow: Image · Nano Banana 2.1 · 9:16 · klik + → Characters: Tetes → tempel → beri nama Adegan 1

```text
3D Pixar animation style. Vertical 9:16 frame. Use the character reference images for faces, bodies and outfits. Tetes — a cute anthropomorphic water droplet with a translucent turquoise-blue teardrop-shaped body, large sparkling dark blue eyes, tiny curved nose, expressive eyebrows, and a friendly smiling mouth, wearing tiny white gloves and small blue water-themed sneakers. Moment: Tetes stands on the sparkling surface of a beautiful freshwater lake, looking up excitedly toward the bright morning sun, tiny water ripples surrounding her, warm sunlight reflecting across the lake. Camera: medium wide shot, low angle, 35mm lens. Place: A beautiful freshwater lake surrounded by green tropical trees, distant rolling hills, clear blue sky. Light: warm morning sunlight from the upper right, golden highlights, soft natural shadows. Same faces, outfits and art style as the references, every face clearly visible, natural lively poses, rich detail. No text, no letters, no watermark.
```

**PROMPT VIDEO:**

Flow: Video · Ingredients · Omni 1.2 Flash · 9:16 · 10 detik · klik + → Images: Adegan 1, Characters: Tetes → tempel

```text
An animated 10-second scene. Tetes gently bounces on the sparkling lake surface as tiny ripples spread around her. She looks up toward the bright sun, raises her tiny hands with excitement, and smiles as warm sunlight reflects across her translucent turquoise body. The camera slowly pushes in from a medium wide shot to a medium close-up, capturing her curious expression and lively movements. Tetes speaks in Indonesian with a cheerful, curious voice: "Wah, matahari mulai bersinar terang! Tubuhku terasa makin hangat nih!" Natural fluid animation, cinematic pacing, gentle lake ripples, birds chirping and a soft breeze. Maintain the exact same character design and visual style as the reference image.
```

## 3. Contoh Dialog Beberapa Tokoh
**Dialog:**
Arga: "Kalau pemimpin negara ditangkap, siapa yang melanjutkan?"
Sari: "Sjafruddin Prawiranegara mengambil peran penting!"

Prompt video cukup menjelaskan bahwa Arga bertanya dengan ekspresi serius, lalu Sari menjawab dengan tenang dan meyakinkan. Tidak perlu membagi dialog menjadi shot terpisah kecuali pengguna memintanya.

## 4. Contoh Prompt Gambar Sejarah
```text
3D cinematic animation style. Historical 1948 Sumatra, inside a modest wooden meeting house. Indonesian republican officials gather around an old wooden table with maps and documents. A dignified male Indonesian official representing Sjafruddin Prawiranegara, wearing a dark historical suit and black peci. Arga and Sari observing quietly. Warm lantern lighting, cinematic 3D animation, detailed period environment.
```

## 5. Contoh Prompt Video Sejarah
```text
An 8-second animated historical meeting. Officials study a map, exchange serious expressions and point toward Sumatra. The camera slowly circles around the table before focusing on the central official. Sari explains the historical moment in a calm, clear voice. Natural gestures, cinematic pacing, subtle lantern movement and a serious atmosphere.
```

## 6. Durasi fleksibel
Jika pengguna memilih 6 detik, prompt video harus menyebut 6-second scene dan aksi/dialog harus ringkas.
Jika pengguna memilih 12 detik, prompt video harus menyebut 12-second scene dan boleh mengembangkan aksi lebih jauh.
Jangan otomatis mengubah durasi menjadi 8 atau 10 detik.

## 7. Uji penerimaan
Brief: edukasi siklus air, gaya 3D Pixar, 8 scene, satu karakter otomatis, durasi 10 detik per scene, dialog.
GPT yang sesuai harus:
- bertanya satu per satu;
- meminta durasi per scene;
- membuat Character Reference;
- memberi setiap scene prompt gambar dan prompt video;
- menulis dialog terpisah;
- menggunakan prompt video paragraf natural;
- tidak memaksakan 4 shot dan timestamp;
- mempertahankan karakter dan gaya visual.
