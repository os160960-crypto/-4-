/*
	[진화과정은 다음과 같습니다.]
	이상해씨 - 이상해풀 - 이상해꽃
	파이리 - 리자드 - 리자몽
	꼬부기 - 어니부기 - 거북왕

	1. pokeName 변수(배열)를 생성
	2. pokeName 안에 ID값 name1, name2, name3를 가져오세요.
	- document.getElementById("id")를 사용하세요.

	3. pokeLevel 변수(배열)를 생성
	4. pokeLevel 안에 Class값 level1, level2, level3를 가져오세요.
	- document.getElementsByClassName("class")를 사용하세요.

	5. pokeImg변수(배열)를 생성
	6. pokeImg 안에 Class값 cha1, cha2, cha3를 가져오세요.
	- document.getElementsByClassName("class")를 사용하세요.

	7. 만약 레벨이 10이상이면 1번 진화 
	8. 레벨이 20 이상이면 2번 진화하게 만드세요.
	- 7번과 8번을 else if문으로 만들어주세요.

	9. 나머지 캐릭터도 동작하게 만들어주세요.

	10. 포켓몬 이미지를 클릭하면 레벨이 5씩 증가하게 만드세요.

	11. 만약 모두가 최종진화를 했다면 로고를 logo2.png로 바꾸세요.

*/

var pokeName = {
	name1: document.getElementById("name1"),
	name2: document.getElementById("name2"),
	name3: document.getElementById("name3"),
};
var pokeLevel = {
	level1: document.getElementsByClassName("level1"),
	level2: document.getElementsByClassName("level2"),
	level3: document.getElementsByClassName("level3"),
};
var pokeImg = {
	cha1: document.getElementsByClassName("cha1"),
	cha2: document.getElementsByClassName("cha2"),
	cha3: document.getElementsByClassName("cha3"),
};

if (pokeLevel.level1[0].innerText >= 20) {
	pokeName.name1.innerText = "이상해꽃";
	pokeImg.cha1[0].src = "icon01_3.png";
}
else if (pokeLevel.level1[0].innerText >= 10) {
	pokeName.name1.innerText = "이상해풀";
	pokeImg.cha1[0].src = "icon01_2.png";
}
pokeImg.cha1[0].onclick = function() {
	pokeLevel.level1[0].innerText = parseInt(pokeLevel.level1[0].innerText) + 5;
	if (pokeLevel.level1[0].innerText >= 20) {
		pokeName.name1.innerText = "이상해꽃";
		pokeImg.cha1[0].src = "icon01_3.png";
	}
	else if (pokeLevel.level1[0].innerText >= 10) {
		pokeName.name1.innerText = "이상해풀";
		pokeImg.cha1[0].src = "icon01_2.png";
	}
	checkFinalEvolution();
}
if (pokeLevel.level2[0].innerText >= 20) {
	pokeName.name2.innerText = "리자몽";
	pokeImg.cha2[0].src = "icon02_3.png";
}
else if (pokeLevel.level2[0].innerText >= 10) {
	pokeName.name2.innerText = "리자드";
	pokeImg.cha2[0].src = "icon02_2.png";
}
pokeImg.cha2[0].onclick = function() {
	pokeLevel.level2[0].innerText = parseInt(pokeLevel.level2[0].innerText) + 5;
	if (pokeLevel.level2[0].innerText >= 20) {
		pokeName.name2.innerText = "리자몽";
		pokeImg.cha2[0].src = "icon02_3.png";
	}
	else if (pokeLevel.level2[0].innerText >= 10) {
		pokeName.name2.innerText = "리자드";
		pokeImg.cha2[0].src = "icon02_2.png";
	}
	checkFinalEvolution();
}
if (pokeLevel.level3[0].innerText >= 20) {
	pokeName.name3.innerText = "거북왕";
	pokeImg.cha3[0].src = "icon03_3.png";
}
else if (pokeLevel.level3[0].innerText >= 10) {
	pokeName.name3.innerText = "어니부기";
	pokeImg.cha3[0].src = "icon03_2.png";
}
pokeImg.cha3[0].onclick = function() {
	pokeLevel.level3[0].innerText = parseInt(pokeLevel.level3[0].innerText) + 5;
	if (pokeLevel.level3[0].innerText >= 20) {
		pokeName.name3.innerText = "거북왕";
		pokeImg.cha3[0].src = "icon03_3.png";
	}
	else if (pokeLevel.level3[0].innerText >= 10) {
		pokeName.name3.innerText = "어니부기";
		pokeImg.cha3[0].src = "icon03_2.png";
	}
	checkFinalEvolution();
}
function checkFinalEvolution() {
	if (pokeName.name1.innerText === "이상해꽃" && 
		pokeName.name2.innerText === "리자몽" &&
		pokeName.name3.innerText === "거북왕") {
		document.querySelector(".logo").src = "logo2.png";
	}
};