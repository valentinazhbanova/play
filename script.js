let text = "Let's start the game!!!";
let i= 0;
let speed = 100;

function type() {
    if(i < text.length) {
        document.querySelector('.header').textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
    }
}

type();

const input = document.querySelector('#guess');
const button = document.querySelector('#btn');

button.addEventListener('click', play);

function play() {
    const userNumber = document.querySelector('#guess').value;
    if(userNumber < 1 || userNumber > 20) {
        Swal.fire({
            icon: 'error',
            title: 'Oops!...',
            text: 'Enter a number from 1 to 20!',
          })
    }
    else if(isNaN(userNumber)) {
        Swal.fire({
            icon: 'error',
            title: 'Oops!...',
            text: 'You need to enter a number!',
          })
    }
    else {
        if(userNumber < answer) {
            Swal.fire({
                text: 'Try a higher number!',
              })
        }
        else if(userNumber > answer) {
            Swal.fire({
                text: 'Try a smaller number!',
              })
        }
        else{
            Swal.fire({
                title: 'VICTORY!!!',
                imageUrl: 'https://images.unsplash.com/photo-1531686264889-56fdcabd163f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Nnx8Y29uZmV0dGl8ZW58MHx8MHx8&auto=format&fit=crop&w=500&q=60',
                imageWidth: 400,
                imageHeight: 270,
                imageAlt: 'VICTORY',
              })
        }
    }
}

const answer = Math.floor(Math.random()*20)+1;

input.addEventListener('keypress', function(e) {
    if(e.keyCode ===13) {
        play();
    }
})

/* ---- particles.js config ---- */

particlesJS("particles-js", {
    "particles": {
      "number": {
        "value": 120,
        "density": {
          "enable": true,
          "value_area": 800
        }
      },
      "color": {
        "value": "#ffffff"
      },
      "shape": {
        "type": "circle",
        "stroke": {
          "width": 0,
          "color": "#000000"
        },
        "polygon": {
          "nb_sides": 5
        },
        "image": {
          "src": "img/github.svg",
          "width": 100,
          "height": 100
        }
      },
      "opacity": {
        "value": 0.5,
        "random": false,
        "anim": {
          "enable": false,
          "speed": 1,
          "opacity_min": 0.1,
          "sync": false
        }
      },
      "size": {
        "value": 4,
        "random": true,
        "anim": {
          "enable": false,
          "speed": 40,
          "size_min": 0.1,
          "sync": false
        }
      },
      "line_linked": {
        "enable": true,
        "distance": 150,
        "color": "#ffffff",
        "opacity": 0.4,
        "width": 1
      },
      "move": {
        "enable": true,
        "speed": 3,
        "direction": "none",
        "random": false,
        "straight": false,
        "out_mode": "out",
        "bounce": false,
        "attract": {
          "enable": false,
          "rotateX": 600,
          "rotateY": 1200
        }
      }
    },
    "interactivity": {
      "detect_on": "canvas",
      "events": {
        "onhover": {
          "enable": true,
          "mode": "grab"
        },
        "onclick": {
          "enable": true,
          "mode": "push"
        },
        "resize": true
      },
      "modes": {
        "grab": {
          "distance": 140,
          "line_linked": {
            "opacity": 1
          }
        },
        "bubble": {
          "distance": 400,
          "size": 40,
          "duration": 2,
          "opacity": 8,
          "speed": 3
        },
        "repulse": {
          "distance": 200,
          "duration": 0.4
        },
        "push": {
          "particles_nb": 4
        },
        "remove": {
          "particles_nb": 2
        }
      }
    },
    "retina_detect": true
  });
  
  
  /* ---- stats.js config ---- */
  
  var count_particles, stats, update;
  stats = new Stats;
  stats.setMode(0);
  stats.domElement.style.position = 'absolute';
  stats.domElement.style.left = '0px';
  stats.domElement.style.top = '0px';
  document.body.appendChild(stats.domElement);
  count_particles = document.querySelector('.js-count-particles');
  update = function() {
    stats.begin();
    stats.end();
    if (window.pJSDom[0].pJS.particles && window.pJSDom[0].pJS.particles.array) {
      count_particles.innerText = window.pJSDom[0].pJS.particles.array.length;
    }
    requestAnimationFrame(update);
  };
  requestAnimationFrame(update);