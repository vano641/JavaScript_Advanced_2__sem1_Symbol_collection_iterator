const divElements = document.querySelectorAll('div');
const arrayFromDivEl = Array.from(divElements);

function filterArray(arrayFromDivEl) {
    const arrayDataActive = arrayFromDivEl.filter((item) => item.hasAttribute('data-active'));
    return arrayDataActive;
}

filterArray(arrayFromDivEl).forEach(element => {
    console.log(element);
    //<div data-active="true">Element 2</div>
    //<div data-active="true">Element 4</div>
});

