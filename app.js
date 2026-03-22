const board=document.querySelector(".board");
const startButton=document.querySelector(".btn");
const modal=document.querySelector('.modal');
const StartGame=document.querySelector('.start-game');
const gameOver=document.querySelector('.game-over');
const restartButton=document.querySelector(".btn-restart");

const highScoreElement=document.querySelector('#high-score');
const ScoreElement=document.querySelector('#score');
const timeElement=document.querySelector('#Time');

const blockHeight=50;
const blockWidth=50;

let highScore=localStorage.getItem("highScore")||0;
let score=0;
let time=`00-00`;

highScoreElement.innerText=highScore;

let intervalId=null;
let timerIntervalId=null;

const cols=Math.floor(board.clientWidth/blockWidth);
const rows=Math.floor(board.clientHeight/blockHeight);

let food={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}

const blocks=[];
let snake=[{x:1,y:3},];

let direction="down";

const directions={
    'ArrowUp':'up',
    'ArrowDown':'down',
    'ArrowLeft':'left',
    'ArrowRight':'right',
    'w':'up',
    'a':'left',
    's':'down',
    'd':'right',
};  

for(let row=0;row<rows;row++)
{
    for(let col=0;col<cols;col++)
    {
        const block=document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        blocks[`${row}-${col}`]=block;
    }
}

function render(){
    let head=null;

    blocks[`${food.x}-${food.y}`].classList.add("food");

    if(direction==='left')
    {
        head={x:snake[0].x,y:snake[0].y-1};
    }
    else if(direction==='right')
    {
        head={x:snake[0].x,y:snake[0].y+1};
    }
    else if(direction==='down')
    {
        head={x:snake[0].x+1,y:snake[0].y};
    }
    else
    {
        head={x:snake[0].x-1,y:snake[0].y};
    }

    if(head.x<0 || head.x>=rows || head.y<0 || head.y>=cols)
    {
       clearInterval(intervalId);
       modal.style.display="flex";
       StartGame.style.display="none";
       gameOver.style.display="flex";
       return;
    } 
     
    // food consume
    if(head.x==food.x && head.y==food.y){
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        food={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)};
        blocks[`${food.x}-${food.y}`].classList.add("food");
        snake.unshift(head);

        score+=10;
        ScoreElement.innerText=score;

        if(score>highScore)
        {
            highScore=score;
            localStorage.setItem('highScore',highScore.toString());
        }
    }

    snake.forEach(segment=>{
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    })

    snake.unshift(head);
    snake.pop();

    snake.forEach(segment=>{
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    })
}

startButton.addEventListener("click",(e)=>{
modal.style.display='none';
intervalId=setInterval(()=>{render()},300);
timerIntervalId=setInterval(()=>{
    let [min,sec]=(time||'00-00').split('-').map(Number);

    if(sec==59)
    {
        min+=1;
        sec=0;
    }
    else
    {
        sec+=1;
    }
    time=`${min}-${sec}`;
    timeElement.innerText=time;
},1000)
 });

restartButton.addEventListener('click',(e)=>{
    clearInterval(intervalId);
    modal.style.display='none';
    blocks[`${food.x}-${food.y}`].classList.remove("food");

    snake.forEach(segment=>{
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    })

    
    score=0;
    time=`00-00`;
    ScoreElement.innerText=score;
    timeElement.innerText=time;
    highScoreElement.innerText=highScore;
    snake=[{x:1,y:3},];
    direction='down';
    food={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)};
    intervalId=setInterval(()=>{render()},300);
});

addEventListener("keydown",(event)=>{
    direction=directions[event.key];
});

