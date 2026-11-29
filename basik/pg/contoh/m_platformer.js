mulai(320, 240);

let velY = 0;
let velX = 2;
let diLantai = false;
let accY = 0.1;

let bintang = muatGambar("bintang.png");
ukuranGambar(bintang, 32, 32);
bintang.y = 100;

let astro = muatGambar("astronot.png");
posisiGambar(astro, 32, 32);
ukuranGambar(astro, 32, 32);

let halangan = muatGambar("kotak.png");
ukuranGambar(halangan, 48, 48);
posisiGambar(halangan, 160, 190);

function update() {
	velY += accY;
	astro.y += batasi(velY, -31, 31);

	if (velY > 0) {
		diLantai = false;

		if (astro.y + 32 > 240) {
			diLantai = true;
			velY = 1;
			astro.y = 240 - 32;
		}

		if (!diLantai && gambarTabrakan(astro, halangan)) {
			astro.y = halangan.y - 32;
			velY = 1;
			diLantai = true;
		}
	}

	if (tombolDitahan("ArrowRight")) {
		astro.x += velX;

		if (astro.x + 32 > 320) astro.x = 320 - 32;

		if (gambarTabrakan(astro, halangan)) {
			astro.x = halangan.x - 32;
		}
	}
  
	if (tombolDitahan("ArrowLeft")) {
		astro.x -= velX;
		if (astro.x < 0) astro.x = 0;

		if (gambarTabrakan(astro, halangan))
			astro.x = halangan.x + 48;
	}

	if (tombolDitahan('ArrowUp')) {
		if (diLantai) {
			velY = -4;
			astro.y += velY;
			diLantai = false;
		}
	}

	if (gambarTabrakan(astro, bintang)) {
		bintang.x = acak(0, 300);
	}

	bl();
	stempel(astro);
	stempel(halangan);
	stempel(bintang);
}
