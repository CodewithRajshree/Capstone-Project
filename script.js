let images =[
            "C:/Users/Rajendra/Desktop/HTML&CSS codingal/Capstone/image1.jpeg",
            "C:/Users/Rajendra/Desktop/HTML&CSS codingal/Capstone/image2.jpeg",
            "C:/Users/Rajendra/Desktop/HTML&CSS codingal/Capstone/image3.jpeg",
             "C:/Users/Rajendra/Desktop/HTML&CSS codingal/Capstone/image4.jpeg",
        ];
        let index= 0;

        function changeImage(){
            index++;
            if(index>= images.length){
                index=0;
            }
            document.getElementById("slider").src= images[index];
        }
        setInterval(changeImage, 1000);
    