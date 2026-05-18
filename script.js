let num = 0;
const baseNum = 1;
let multipler = 1;
let addoner = 0;
let clicks = 0;

let wheelcost = 25;
let spinning = false;
let wheelspins = 0;


let addons = [
    {
        addon: 0,
        cost: 2,
        additioner: 1,
        costmulti: 0.1,
        purchase: 10,
        max: 1000,
        
    },

    {
        addon: 0,
        cost: 5,
        additioner: 2,
        costmulti: 0.1,
        purchase: 100,
        max: 800,
        
    },

    {
        addon: 0,
        cost: 10,
        additioner: 10,
        costmulti: 0.1,
        purchase: 1000,
        max: 800,
        
    },

    {
        addon: 0,
        cost: 50,
        additioner: 2,
        costmulti: 0.1,
        purchase: 50000,
        max: 1,
        
    },

    {
        addon: 0,
        cost: 50,
        additioner: 2,
        costmulti: 0.1,
        purchase: 125000,
        max: 1,
        
    },

    {
        addon: 0,
        cost: 50,
        additioner: 2,
        costmulti: 0.1,
        purchase: 1000000000,
        max: 1,
        
    },

];


let mults = [
    {
        multi: 0,
        cost: 25,
        multipler: 0.1,
        costmulti: 1,
        purchase: 100,
        max: 120,
        
    },

    {
        multi: 0,
        cost: 50,
        multipler: 0.25,
        costmulti: 1,
        purchase: 5000,
        max: 120,
        
    },

    {
        multi: 0,
        cost: 50,
        multipler: 2,
        costmulti: 1,
        purchase: 50000,
        max: 1,
        
    },

    {
        multi: 0,
        cost: 50,
        multipler: 2,
        costmulti: 1,
        purchase: 100000,
        max: 1,
       
    },

    {
        multi: 0,
        cost: 50,
        multipler: 2,
        costmulti: 1,
        purchase: 75000,
        max: 1,
        
    },

    {
        multi: 0,
        cost: 50,
        multipler: 2,
        costmulti: 1,
        purchase: 50000000,
        max: 1,
        
    },

];

const wheelRewards = [
    { label: "x2 money", type: "money", value: 2, weight: 40 },
    { label: "x5 money", type: "money", value: 5, weight: 25 },
    { label: "x1.05 Multi", type: "multi", value: 1.05, weight: 15 },
    { label: "+1 Addon", type: "addon", value: 1, weight: 10 },
    { label: "Nothing", type: "none", value: 0, weight: 10 },
];

const wheelRewards2 = [
    { label: "x2 money", type: "money", value: 2, weight: 40 },
    { label: "x5 money", type: "money", value: 5, weight: 25 },
    { label: "x2 Multi", type: "multi", value: 1.05, weight: 15 },
    { label: "+1000 Addon", type: "addon", value: 1, weight: 10 },
    { label: "x1.25", type: "none", value: 0, weight: 10 },
];

function saveGame(){
    const saveData = {
        num: num,
        multipler: multipler,
        addons: addons,
        mults: mults,
        addoner: addoner,
        wheelcost: wheelcost,
        wheelspins: wheelspins,
        clicks: clicks
    };

    localStorage.setItem("clickerSave", JSON.stringify(saveData));
    console.log("gamed saved");
};

function loadGame(){
    const saveData = JSON.parse(localStorage.getItem("clickerSave"));

    if (!saveData) return;

    num = saveData.num ?? 0;
    multipler = saveData.multipler ?? 1;
    addons = saveData.addons ?? addons;
    mults = saveData.mults ?? mults;
    addoner = saveData.addoner ?? 0;
    wheelcost = saveData.wheelcost ?? 5;
    wheelspins = saveData.wheelspins ?? 0;
    clicks = saveData.clicks ?? 0;
    

    Statupd();
};

setInterval(saveGame, 3000);

loadGame();

function resetGame(){
    localStorage.removeItem("clickerSave");
    location.reload();
};

let div = document.getElementById("divydivdiv");
let btna = document.getElementById("btnclick");
let html = "";

document.getElementById("TotalStat").innerText = moneyAbbreviations(num);
document.getElementById("TotalMulti").innerText = moneyAbbreviations(multipler);
document.getElementById("TotalAddon").innerText = moneyAbbreviations(addoner);

stuffcheck();
formulachanger();

function clicker(){
    numupd(0);
    clicks += 1;
    console.log("clicks: " + clicks);
    btna.classList.add("scaleobject");
    Statupd()
};

function shopyclicky(val, val2, cell){
    Upgradebtn(val, val2, cell);
};

function formulachanger(){
    let textthing = document.getElementById("intruct")
    let formula;
    
    formula = `1 + (${addoner} * ${multipler}) = ${numupd(1)}`;

    if (addons[4].addon == addons[4].max){
        formula = `1 + ((${Math.round(addoner)} + ${(1 + (Math.round(clicks * 0.001)))}) * ${Math.round(multipler)}) = ${Math.round(numupd(1))}`;
    };


    textthing.innerText = formula;
}

function numupd(val){
    let finalNum = baseNum;
    let adderaddiddiddoneraddon = addoner;

    // Add addons
    
    if (addons[4].addon == addons[4].max){
        adderaddiddiddoneraddon *= (1 + (clicks * 0.001));
        console.log("clickMulti: " +  (1 + (clicks * 0.001)));
    };

    if (addons[3].addon == addons[3].max){
        console.log("thing")
        console.log(finalNum += adderaddiddiddoneraddon * (1 + (wheelspins / 1)));

    } else{
        finalNum += adderaddiddiddoneraddon;
    };

    // Apply multipliers
    finalNum *= multipler;

    if (mults[2].multi == mults[2].max){
        finalNum *= 2;
    }

   if (mults[3].multi == mults[3].max){
    finalNum *= 2.5;
}

if (mults[5].multi == mults[5].max){
    finalNum *= 100;

    if (!document.getElementById("containa")){
        document.getElementById("container").style.marginLeft = "0px";
        document.getElementById("container").style.margin = "10px";

        document.getElementById("divydivdiv").innerHTML += `
        <div id="containa">
            <img id="imgthing" style="z-index: -1; height: 200px;" src="subaru.gif">
            <img id="imgthing" style="z-index: -1; height: 200px;" src="monsteraura.gif">
            <img id="imgthing" style="z-index: -1; height: 200px;" src="happy.gif">
        </div>`;
    }
}

    

    if(val == 0){
    num += finalNum;
    } else{
        return finalNum;
    };

    console.log(finalNum);
    console.log(moneyAbbreviations(num));

    return num;
};


function Statupd(){
    if (document.getElementById("TotalStat")){
        document.getElementById("TotalStat").innerText = moneyAbbreviations(num);
    };
    if (document.getElementById("TotalMulti")){
        document.getElementById("TotalMulti").innerText = moneyAbbreviations(multipler);
    };
    if (document.getElementById("TotalAddon")){
        document.getElementById("TotalAddon").innerText = moneyAbbreviations(addoner);
    }

    
};

function stuffcheck(){
     let button = document.getElementById("btnclick");

     
    if (mults[2].multi == mults[2].max){

        if (button && addons[5].addon != 0){
             button.style.backgroundImage = "image-set('ribggbuGOLD.jpg')";
             button.style.boxShadow = "0px 0px 10px yellow";
        };
    };
    
    if (addons[3].addon == addons[3].max){

        html = ``;

        html = `<img id="fred" src="fred.jpg">`;

        document.getElementById("container").innerHTML += html;
    };

    if (addons[4].addon == addons[4].max){

        let imgth = document.createElement('img');
        imgth.src = 'daryl.jpg';
        imgth.id = 'daryl';

        document.getElementById("container").insertBefore(imgth, document.getElementById("btnclick"));
        
        
    };

    if (mults[5].multi == mults[5].max){


        html = ``;

        html = `<button id="Winbtn" onclick="Winbox()">Click the button</button>`;


        document.body.innerHTML += html;
        
    };

    if (addons[5].addon == addons[5].max){
        button.style.backgroundImage = "image-set('expie.jpg')";
        button.style.backgroundSize = "cover";
        button.innerText = "";
    }

    

};

function clickyui(){
    html = ``;

    html = `<div id="container">
        <h1>Clicker stuff</h1>
        <button id="btnclick" onclick="clicker()">Click</button>
    </div>
    <div class="statsstuff" id="statsgui">
        <div class="statthingything"><p>Clicks</p></div>
        <div class="statthingythingthing"><p id="TotalStat">${moneyAbbreviations(num)}</p></div>
        <div class="statthingything"><p>Multi</p></div>
        <div class="statthingythingthing"><p id="TotalMulti">${moneyAbbreviations(multipler)}</p></div>
        <div class="statthingything"><p>Addon/Base</p></div>
        <div class="statthingythingthing"><p id="TotalAddon">${moneyAbbreviations(addoner)}</p></div>
    </div>`;

    
    div.innerHTML = html;
    document.getElementById("instructions").style.opacity = 1;

    stuffcheck();
    formulachanger();
};

function costcheck(val){
    let block = addons[val];

    let addonthing = block.addon;
    let multi = block.additioner;
    let cost = block.cost;
    let costadd = block.costmulti;

    if (cost * addonthing == 0){
        return block.purchase;
    } else{
        for (let i = 0; i < addonthing; i++){
            if (i % 10 === 0 && i !== 0){
                multi += costadd;
            }

        };

        return (cost * ( addonthing * cost));
        
    };
};

function costcheck2(val){
    let block = mults[val];

    let multithing = block.multi;
    let multi = block.multipler;
    let cost = block.cost;
    let costadd = block.costmulti;

    if (cost * multithing == 0){
        return block.purchase;
    } else{
        for (let i = 0; i < multithing; i++){
            if (i % 10 === 0 && i !== 0){
                multi += costadd;
            };

        };

        
       
        return (cost * ( multithing * cost));
        
    };
};


function moneyAbbreviations(num){
    if(num < 1000) return num.toFixed(2);

    const moneyShorten = [
  'K','M','B','T',
  'Qa','Qn','Sx','Sp','Oc','No',
  'Dc','Ud','Dd','Td','Qad','Qnd','Sxd','Spd','Ocd','Nod',
  'Vg','Uvg','Dvg','Tvg','Qavg','Qnvg','Sxvg','Spvg','Ocvg','Novg',
  'Tg','Utg','Dtg','Ttg','Qatg','Qntg','Sxtg','Sptg','Octg','Notg'
];

    let i = -1;

    while (num >= 1000 && i < moneyShorten.length -1){
        num /= 1000;
        i++;
    }
    return num.toFixed(2) + moneyShorten[i];
}


let secretthing = false;

function Shopui(){
    if (document.getElementById("container")){
        document.getElementById("container").remove();
    };
    if (document.getElementById("statsgui")){
        document.getElementById("statsgui").remove();
    };
    if (document.getElementById("instructions")){
        document.getElementById("instructions").style.opacity = 0;
    }
    if(document.getElementById("Winbtn")){
        document.getElementById("Winbtn").remove();
    };
    
    html = ``;

    html = `<div id="shopstuff">
        <h1>Shop <br>
        Addons/Multis
        <hr style="border-color: black; margin-top: 8px">
        </h1>
        <div id="divthatdivsalltheshopdivs">
        <div id="shopblockyblock">
        <button id="btnupd" onclick="shopyclicky(0, 0, 'cost1')">+1
        <p id="cost1">${ShopNameChanger(0, 0)}</p></button>

        <button id="btnupd" onclick="shopyclicky(1, 0, 'cost2')">+2
        <p id="cost2">${ShopNameChanger(1, 0)}</p></button>

        <button id="btnupd" onclick="shopyclicky(2, 0, 'cost3')">+10
        <p id="cost3">${ShopNameChanger(2, 0)}</p></button>

        <button id="btnupd" onclick="shopyclicky(3, 3, 'cost4')">fred plush
        <p id="cost4">${ShopNameChanger(3, 3)}</p></button>

        <button id="btnupd" onclick="shopyclicky(4, 3, 'cost5')">Listen here olive oil
        <p id="cost5">${ShopNameChanger(4, 3)}</p></button>

        <button id="btnupdS" onclick="shopyclicky(5, 3, 'cost6')">Secret
        <p id="cost6">${ShopNameChanger(5, 3)}</p></button>

        </div>



        <div id="shopblockyblock">
        <button id="btnupd" onclick="shopyclicky(0, 1, 'costm1')">*0.1
        <p id="costm1">${ShopNameChanger(0, 1)}</p></button>
        
        <button id="btnupd" onclick="shopyclicky(1, 1, 'costm2')">*0.25
        <p id="costm2">${ShopNameChanger(1, 1)}</p></button>
            
        <button id="btnupd" onclick="shopyclicky(2, 2, 'costm3')">golden button
        <p id="costm3">${ShopNameChanger(2, 2)}</p></button>

        <button id="btnupd" onclick="shopyclicky(3, 2, 'costm4')">A dream, I had never ending dream
        <p id="costm4">${ShopNameChanger(3, 2)}</p></button>

        <button id="btnupd" onclick="shopyclicky(4, 2, 'costm5')">Wheel Upgrade
        <p id="costm5">${ShopNameChanger(4, 2)}</p></button>

        <button id="btnupd" onclick="shopyclicky(5, 2, 'costm6')">THE button
        <p id="costm6">${ShopNameChanger(5, 2)}</p></button>

        </div>
        
        

        </div>

    </div>

    <div id="Wheelstuff">
        <h1>Wheely</h1>
        <div id="wheelWrapper">
            <div id="pointer"></div>
            <div id="wheel">
            <svg id="wheelSVG" viewBox="0 0 200 200"></svg>
            </div>
            <button id="wheelbtn" onclick="spinWheel()">Spin</button> <p id="costwheeltext">${wheelcost}</p>
            <p id="wheelResult"></p>
        </div>
    </div>
    `;

    
    div.innerHTML = html;
    setTimeout(createCurvedLabels, 0);

    if(secretthing){
        document.getElementById("btnupdS").style.opacity = 1;
    }else {
        document.getElementById("btnupdS").style.opacity = 0;
    };

};

function ShopNameChanger(val, val2){
    let thing;
    if (val2 == 0){
        thing = addons[val].addon;
    if (thing >= addons[val].max){
        return "Max";
    }else if (thing == 0){
        return "purchase: " + moneyAbbreviations(costcheck(val));
    }else{
        return "cost: " + moneyAbbreviations(costcheck(val));
        
    };
    } else if (val2 == 1) {
        thing = mults[val].multi;
    if (thing == mults[val].max){
        return "Max";
    } else if (thing == 0){
        return "purchase: " + moneyAbbreviations(costcheck2(val));
    }else{
        return "cost: " + moneyAbbreviations(costcheck2(val));
        
    };
    } else if (val2 == 2){
        if (mults[val].multi >= mults[val].max) {
            return "bought";
        };
        return "purchase: " + moneyAbbreviations(mults[val].purchase);
    } else if (val2 == 3){
        if (addons[val].addon >= addons[val].max) {
            return "bought";
        };
        return "purchase: " + moneyAbbreviations(addons[val].purchase);;
    };
    
};


// code for each button that increase numeral value for the selected variable that is defined as an upgrade in an array that it takes from and adds on the clickers value each time it is clicked like: a variable that is makes the basevalue increaed from 1 to 3 or it could be a variable that is a called a multiplierval or multival that can multiply the value of the baseNum of the clicker.
function Upgradebtn(val, val2, cell){
    console.log("val:"+val+" val2:"+val2+" cell:"+cell);

    if (val2 == 0 && addons[val].max <= addons[val].addon){
        document.getElementById(cell).innerText = "Max";
        console.log(addons[val].addon);
        return;
    } else if (val2 == 1 && mults[val].max <= mults[val].multi){
        document.getElementById(cell).innerText = "Max";
        console.log("multituff "+mults[val].multi);
        return;
    } else if (val2 == 2 && mults[val].max <= mults[val].multi){
        return "bought";
    };

    let cost;
    if (val2 == 0 || val2 == 3){
       cost = costcheck(val);
    } else{
       cost = costcheck2(val);
    }
    if (num >= cost){
        console.log("costinbtn"+cost);
        console.log(num);
        num -= cost;
        Statupd();
    } else{
        return;
    };
    
    console.log(cell)
    if (val2 == 0){
        addons[val].addon += addons[val].additioner;
        addoner += addons[val].additioner;

        document.getElementById(cell).innerText = `cost: ${moneyAbbreviations(costcheck(val))}`;
        console.log(addons[val].addon)
    } else if (val2 == 1){
        mults[val].multi += mults[val].multipler;
        multipler += mults[val].multipler;
        console.log("multituff "+mults[val].multi);
        document.getElementById(cell).innerText = `cost: ${moneyAbbreviations(costcheck2(val))}`;
    } else if (val2 == 2) {
        document.getElementById(cell).innerText = "bought";
        mults[val].multi = 1;
    } else if (val2 == 3) {
        document.getElementById(cell).innerText = "bought";
        addons[val].addon = 1;
    };

    Statupd();
    
};

let lastSpin = 0;

function spinWheel(){
    const now = Date.now();

    if (spinning || now - lastSpin < 3000){
        
        return;
    };

    if (wheelcost <= num){
        num -= wheelcost;
        if(mults[4].multi == mults[4].max){
            wheelcost = Math.round(wheelcost * 2.2);
        }else{
            wheelcost = Math.round(wheelcost * 1.2);
        };

        document.getElementById("costwheeltext").innerText = wheelcost;
    }else{ 
        return;
    };

    spinning = true;
    lastSpin = now;
    wheelspins += 1;


    const wheel = document.getElementById("wheel");
    let rewardstuff;

    if (mults[4].multi == mults[4].max){

        rewardstuff = wheelRewards2;
    }else{
        rewardstuff = wheelRewards;
    };

    const rewardIndex = Math.floor(Math.random() * rewardstuff.length);
    const reward = rewardstuff[rewardIndex];

    const sliceAngle = 360 / rewardstuff.length;

    
    const finalAngle =
        (360 * 5) + (360 - (rewardIndex * sliceAngle) - sliceAngle / 2);

    wheel.style.transition = "transform 3s ease-out";
    wheel.style.transform = `rotate(${finalAngle}deg)`;

    setTimeout(() => {
        giveReward(reward);
        spinning = false;
    }, 3000);
};

function createCurvedLabels(){
    const svg = document.getElementById("wheelSVG");

    let rewardstuff;

    if (mults[4].multi == mults[4].max){

        rewardstuff = wheelRewards2;
    }else{
        rewardstuff = wheelRewards;
    };

    if (!svg){
        return
    }
    svg.innerHTML = ""; // clear old

    const cx = 100;
    const cy = 100;
    const radius = 75;

    const sliceAngle = 360 / rewardstuff.length;

    for (let i = 0; i < rewardstuff.length; i++){
    const startAngle = (i * sliceAngle) - 90;
    const endAngle = startAngle + sliceAngle;

    const midAngle = startAngle + sliceAngle / 2;

    let start, end, sweepFlag;

    // flip bottom half so text is readable
    if (midAngle > 90 && midAngle < 270){
        start = polarToCartesian(cx, cy, radius, startAngle);
        end = polarToCartesian(cx, cy, radius, endAngle);
        sweepFlag = 1;
    } else {
        start = polarToCartesian(cx, cy, radius, endAngle);
        end = polarToCartesian(cx, cy, radius, startAngle);
        sweepFlag = 0;
    }

    const pathData = `
        M ${start.x} ${start.y}
        A ${radius} ${radius} 0 0 ${sweepFlag} ${end.x} ${end.y}
    `;

        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        const pathId = "path" + i;

        path.setAttribute("d", pathData);
        path.setAttribute("id", pathId);
        path.setAttribute("fill", "none");

        svg.appendChild(path);

        const slice = document.createElementNS("http://www.w3.org/2000/svg", "path");

        const largeArc = sliceAngle > 180 ? 1 : 0;

        const startOuter = polarToCartesian(cx, cy, radius, startAngle);
        const endOuter = polarToCartesian(cx, cy, radius, endAngle);

        const d = `
            M ${cx} ${cy}
            L ${startOuter.x} ${startOuter.y}
            A ${radius} ${radius} 0 ${largeArc} 1 ${endOuter.x} ${endOuter.y}
            Z
        `;



       

        svg.appendChild(slice);

        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        const textPath = document.createElementNS("http://www.w3.org/2000/svg", "textPath");

        textPath.setAttributeNS("http://www.w3.org/1999/xlink", "href", "#" + pathId);
        textPath.setAttribute("startOffset", "50%");
        textPath.setAttribute("text-anchor", "middle");

        textPath.textContent = rewardstuff[i].label;

        text.appendChild(textPath);
        text.setAttribute("font-size", "10");
        text.setAttribute("fill", "black");

        svg.appendChild(text);
    };
};

    function polarToCartesian(cx, cy, r, angle){
    const rad = (angle * Math.PI) / 180;
    return {
        x: cx + r * Math.cos(rad),
        y: cy + r * Math.sin(rad)
    };
};

function giveReward(reward){
    let text = "hi";

    if (reward.type === "money"){
        num *= reward.value;
        text = `You got ${reward.value}x money!`;
    }

    else if (reward.type === "multi"){
        multipler *= reward.value;
        text = `Multiplier x${reward.value}!`;
    }

    else if (reward.type === "addon"){
        addons[0].addon += reward.value;
        addoner += reward.value;
        text = `+${reward.value} addon!`;
    }

    else {
        text = "Nothing...";
    }

    document.getElementById("wheelResult").innerText = text;
    Statupd();
    saveGame(); // important if you're using save system
};

function Sal(){
    if(document.getElementById("helpbox")){
        document.getElementById("helpbox").remove();
        return;
    };

    html = `
    <div id="helpbox"> Hi </div> `;
    
    document.getElementById("divydivdiv").innerHTML += html;



};

function Winbox(){
    if(document.getElementById("Winboxx")){
        document.getElementById("Winboxx").remove();
        return;
    };

    

    html = ``;

    html = `
    <div id="Winboxx"> YOU WIN i guess <button onclick="closewin()">close</button> </div> `;
    
    document.getElementById("divydivdiv").innerHTML += html;



};

function closewin(){
    if(document.getElementById("Winboxx")){
        document.getElementById("Winboxx").remove();
        return;
    };
}

