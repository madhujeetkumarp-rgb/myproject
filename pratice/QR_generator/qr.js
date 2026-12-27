const qrText = document.getElementById("qr-text");
const sizes = document.getElementById("sizes");
const generateBtn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");

const qrcontainer = document.querySelector(".qr-body");

generateBtn.addEventListener("click",(e)=>{
    e.preventDefault();
    isEmpty();
});

sizes.addEventListener("change",(e)=>{
    size=e.target.value;
    isEmpty();
})

downloadBtn.addEventListener("click",()=>{
    let img = document.querySelector(".qr-body img");
    if(img!==null){
        let imgAtrr = img.getAttribute("src")
        downloadBtn.setAttribute("href",imgAtrr)
    }else{
        downloadBtn.setAttribute("href",`${document.querySelector("canvas").toDataURL()}`);
    }
})

function isEmpty(){
    if(qrText.value.length>0 && qrcontainer.innerHTML==""  ){
        generateQrCode();
    } else if (qrText.value.length==0) {
        alert("enter the text or url to generate your code");
}}

function generateQrCode(){
    new QRCode(qrcontainer,{
        text:qrText.value,
        height:sizes.value,
        width:sizes.value,
        colorLight:"#fff",
        colorDark:"#000",
    });
}