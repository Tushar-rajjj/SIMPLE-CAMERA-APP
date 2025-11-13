const video = document.querySelector("#video");
let imgUrl = [];

function accessVdo() {
    navigator.getUserMedia({
        video: {}
    }, stream => video.srcObject = stream,
        err => console.error(err)
    )
}

accessVdo()


function snapShot (){
    let canvas = document.querySelector('canvas');
    let left = document.querySelector('.left');
    let clickBtn = document.querySelector('.clickBtn');
    let leftBottom = document.querySelector('.leftBottom');
    let imageView = document.querySelector('.imageView');

    let image_data_url = "";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    clickBtn.addEventListener("click",()=>{
        canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
        image_data_url = canvas.toDataURL('image/jpeg');
        imgUrl.push(image_data_url)
        console.log(imgUrl);
        leftBottom.innerHTML=`<img src="${image_data_url}" alt="">`
    })
    
    leftBottom.addEventListener("click",()=>{
        // for (let i = 0; i < imgUrl.length; i++) {
        //     const element = array[i];
            
        // }
        imageView.innerHTML=`<img src="${image_data_url}" alt="">`
        
        imageView.style.display = "flex"
    })

}

snapShot()

