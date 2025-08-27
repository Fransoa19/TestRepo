
let score =  JSON.parse(localStorage.getItem('score'))

    || {
        wins: 0,
        losses: 0,
        ties: 0
        };

updateScore();

function randomMove(){
  let ranNum = Math.random();
  let pcMove = '';

  if(ranNum > 0 && ranNum < 1/3){
    pcMove = 'Rock';
  }
  else if(ranNum > 1/3 && ranNum < 2/3){
    pcMove = 'Paper';
  }
    else if(ranNum > 2/3 && ranNum < 1){
    pcMove = 'Scissors';
  }
  return pcMove;
}

document.querySelector('.js-rock-button').addEventListener('click', ()=>{
  play('Rock')
});
document.querySelector('.js-paper-button').addEventListener('click', ()=>{
  play('Paper')
});
document.querySelector('.js-scissors-button').addEventListener('click', ()=>{
  play('Scissors')
});



function play(playerMove){
  let result = ''
  let pcMove = randomMove();

    if (playerMove === 'Rock'){

          if(pcMove === 'Rock'){
            result = 'Tie';
          }else if (pcMove === 'Paper'){
            result = 'You Lose';
          }else if (pcMove === 'Scissors'){
            result = 'You Win';
          }

        } else if (playerMove === 'Paper'){

            if(pcMove === 'Rock'){
            result = 'You Win';
          }else if (pcMove === 'Paper'){
            result = 'Tie';
          }else if (pcMove === 'Scissors'){
            result = 'You Lose';
          }

        } else if (playerMove === 'Scissors'){

            if(pcMove === 'Rock'){
            result = 'You Lose';
          }else if (pcMove === 'Paper'){
            result = 'You Win';
          }else if (pcMove === 'Scissors'){
            result = 'Tie';
          }
          
        }
        if(result === 'You Win'){
          score.wins ++;
        }else if (result === 'You Lose'){
          score.losses ++;
        }else if (result === 'Tie'){
          score.ties ++;
        }


       document.querySelector('.js-result').innerHTML= result;
         document.querySelector('.js-moves').innerHTML= `You Chose: ${playerMove}, The PC chose: ${pcMove}`;
     
      
   localStorage.setItem('score', JSON.stringify(score)) ;
   
       updateScore();
}




function resetScore(){

  let uSureButtons = `
      <b class= "title"> Do you want to reset?</b>
      <button class="yes-button">Yes</button>
      <button class="no-button">No</button>`;
  document.querySelector('.otherOtherButtons').innerHTML = uSureButtons;


  document.querySelector('.yes-button').addEventListener('click', ()=>{

    score.wins = 0;
    score.losses = 0;
    score.ties = 0;
    localStorage.removeItem('score');

  document.querySelector('.js-result').innerHTML= '';
  document.querySelector('.js-moves').innerHTML= '';
  document.querySelector('.otherOtherButtons').innerHTML =``;

    updateScore();
  });

  document.querySelector('.no-button').addEventListener('click', ()=>{
     document.querySelector('.otherOtherButtons').innerHTML =``;
  });



    

}




 function updateScore(){

        document.querySelector('.js-score').innerText = `SCORE: Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;

      }

  document.querySelector('.reset-button').addEventListener('click', ()=>{
    resetScore();
  });

  let isPlaying = false;
  let intervalId;

function autoPlay(){

    let playerMove = randomMove();


  if (isPlaying === false){
 intervalId = setInterval(() => {
  play(playerMove);
}, 1000)
  isPlaying = true;
  document.querySelector('.autoplay-button').innerText = 'Stop Playing';
  }
  else{
    isPlaying = false;
     document.querySelector('.autoplay-button').innerText = 'Auto Play';
    clearInterval(intervalId);
  }


}

document.querySelector('.autoplay-button').addEventListener('click', ()=>{
  autoPlay();
});

document.addEventListener('keydown', (event) =>{
  if(event.key === 'a'){
    autoPlay();
  }
});

document.addEventListener('keydown', (event) =>{
  if(event.key === 'Backspace'){
    resetScore();
  }
});