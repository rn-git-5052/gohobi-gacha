let gohoubi_list = [];


window.onload = function() {
    loadFromCookie(); 
    renderList();     
};

function addGohoubi() {
    const inputElement = document.getElementById('gohoubi-input');
    const costElement = document.getElementById('cost-input');
    
    const inputText = inputElement.value; 
    const inputCost = costElement.value;  

    if (inputText === "" || inputCost === "") {
        alert("内容とコストを両方入力してね！");
        return;
    }

    let newId = 1;
    if (gohoubi_list.length > 0) {
        newId = gohoubi_list[gohoubi_list.length - 1].id + 1;
    }

    gohoubi_list.push({ 
        id: newId, 
        text: inputText, 
        cost: inputCost 
    });

    inputElement.value = "";
    costElement.value = "";

    renderList();
    saveToCookie();
}

function deleteGohoubi(index) {
    gohoubi_list.splice(index, 1);

    renderList();
    saveToCookie();
}

function drawGacha() {
    const popup = document.getElementById('result-popup');

    if (gohoubi_list.length === 0) {
        alert("まずはご褒美をストックしてね！");
        return;
    }

    
    const randomIndex = Math.floor(Math.random() * gohoubi_list.length);
    const resultItem = gohoubi_list[randomIndex];

    
    popup.style.display = "block";
    popup.innerHTML = "🎉 今日のご褒美 🎉<br><br>" 
                    + resultItem.text + "<br>" 
                    + "<span style='font-size: 14px; color: #888;'>（消費: " + resultItem.cost + "）</span>";
}

function renderList() {
    const listElement = document.getElementById('gohoubi-list');
    listElement.innerHTML = ""; 

    for (let i = 0; i < gohoubi_list.length; i++) {
        const li = document.createElement('li');
        
        const infoDiv = document.createElement('div');
        infoDiv.className = "gohoubi-info";
        
        infoDiv.innerHTML = "<strong>" + gohoubi_list[i].id + ". " + gohoubi_list[i].text + "</strong>"
                          + "<span class='gohoubi-cost'>コスト： " + gohoubi_list[i].cost + "</span>";

        
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = "消化(×)";
        deleteBtn.className = "btn-delete";
        
        deleteBtn.onclick = function() {
            deleteGohoubi(i);
        };

        li.appendChild(infoDiv);
        li.appendChild(deleteBtn);
        listElement.appendChild(li);
    }
}

function saveToCookie() {
    const jsonString = JSON.stringify(gohoubi_list);
    const encodedData = encodeURIComponent(jsonString);
    document.cookie = "gohoubi_list=" + encodedData + "; max-age=" + (60 * 60 * 24 * 365);
}

function loadFromCookie() {
    const cookies = document.cookie.split("; ");
    for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i].split("=");
        if (cookie[0] === "gohoubi_list" && cookie[1]) {
            const decodedData = decodeURIComponent(cookie[1]);
            gohoubi_list = JSON.parse(decodedData);
            break;
        }
    }
}