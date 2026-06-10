const videos = [
{
title:"Learn HTML in 1 Hour",
channel:"AK Code Academy",
views:"120K views",
time:"2 days ago",
thumbnail:"https://picsum.photos/400/250?1",
channelImg:"https://i.pravatar.cc/40?img=1"
},
{
title:"Complete CSS Tutorial",
channel:"AK Code Academy",
views:"240K views",
time:"5 days ago",
thumbnail:"https://picsum.photos/400/250?2",
channelImg:"https://i.pravatar.cc/40?img=2"
},
{
title:"JavaScript Crash Course",
channel:"AK Code Academy",
views:"1.2M views",
time:"1 week ago",
thumbnail:"https://picsum.photos/400/250?3",
channelImg:"https://i.pravatar.cc/40?img=3"
},
{
title:"React JS Full Tutorial",
channel:"AK Code Academy",
views:"700K views",
time:"4 days ago",
thumbnail:"https://picsum.photos/400/250?4",
channelImg:"https://i.pravatar.cc/40?img=4"
},
{
title:"Python for Beginners",
channel:"AK Code Academy",
views:"850K views",
time:"3 days ago",
thumbnail:"https://picsum.photos/400/250?5",
channelImg:"https://i.pravatar.cc/40?img=5"
},
{
title:"Build AI Website",
channel:"AK Code Academy",
views:"450K views",
time:"1 day ago",
thumbnail:"https://picsum.photos/400/250?6",
channelImg:"https://i.pravatar.cc/40?img=6"
},
{
title:"Machine Learning Basics",
channel:"AK Code Academy",
views:"950K views",
time:"6 days ago",
thumbnail:"https://picsum.photos/400/250?7",
channelImg:"https://i.pravatar.cc/40?img=7"
},
{
title:"Node JS Backend Course",
channel:"AK Code Academy",
views:"670K views",
time:"2 weeks ago",
thumbnail:"https://picsum.photos/400/250?8",
channelImg:"https://i.pravatar.cc/40?img=8"
}
];

const container = document.getElementById("videoContainer");

function displayVideos(data){

container.innerHTML="";

data.forEach(video=>{

container.innerHTML+=`
<div class="video-card">

<img class="thumbnail" src="${video.thumbnail}">

<div class="video-info">

<img class="channel-img" src="${video.channelImg}">

<div class="video-details">
<h4>${video.title}</h4>
<p>${video.channel}</p>
<small>${video.views} • ${video.time}</small>
</div>

</div>

</div>
`;

});

}

displayVideos(videos);

function searchVideos(){

const keyword=document
.getElementById("searchInput")
.value
.toLowerCase();

const filtered=videos.filter(video=>
video.title.toLowerCase().includes(keyword)
);

displayVideos(filtered);

}

document.querySelector(".menu-btn")
.addEventListener("click",()=>{

document.querySelector(".sidebar")
.classList.toggle("hide");

});