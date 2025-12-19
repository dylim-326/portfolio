// 이력서 다운로드
document.getElementById("downloadBtn").addEventListener("click", ()=>{
    const link = document.createElement("a");
    link.href = "./resume.docx";
    link.download = ""; // 다운로드시 동일이름으로 저장
    link.click();
})



// 페이지 휠 이동 
const wrap = document.getElementById('wrap');
const containers = document.getElementsByClassName('container');
let page = 0;
const lastPage = containers.length - 1;

window.addEventListener('wheel', (e) => {
    if (e.deltaY > 0) { page++; }
    else if (e.deltaY < 0) { page--; }

    if (page < 0) page = 0;
    if (page > lastPage) page = lastPage;

    console.log(page);
    wrap.style.top = page * -100 + 'vh';
});




// 진행률바
// 진행률바
const skills = {
    "HTML5": 80,
    "CSS3": 80,
    "JavaScript": 60,
    "Python": 60,
    "Github": 60
};

window.addEventListener('load', () => {
    const techList = document.querySelector('#tech');
    techList.querySelectorAll('li').forEach(li => {
        const skillName = li.textContent;
        const percent = skills[skillName];

        const bar = document.createElement('div');
        bar.classList.add('skill-bar');

        const fill = document.createElement('div');
        fill.classList.add('skill-bar-fill');
        fill.style.width = percent + '%'; // 애니메이션 없이 바로 적용
        fill.textContent = percent + '%';
        bar.appendChild(fill);

        li.textContent = skillName;
        li.appendChild(bar);
    });
});





// 모달창 
// 모든 모달 열기 버튼
const openBtns = document.querySelectorAll('.wrap_openModalBtn');
openBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        const modal = btn.nextElementSibling; // 버튼 바로 다음 형제 모달
        modal.style.display = 'block';
    });
});

// 모든 모달 닫기 버튼
const closeBtns = document.querySelectorAll('.modal #close, .modal .close');
closeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        btn.closest('.modal').style.display = 'none';
    });
});
