import "bootstrap";
import "./style.css";

window.onload = function () {

  let pronoun = ['the', 'our'];
  let adj = ['great', 'big'];
  let noun = ['jogger', 'racoon'];
  let extensions = ['.com', '.net', '.us', '.io'];

  let list = document.getElementById("domains");

  for (let i = 0; i < pronoun.length; i++) {
    for (let j = 0; j < adj.length; j++) {
      for (let k = 0; k < noun.length; k++) {
        for (let l = 0; l < extensions.length; l++) {

          let domain = pronoun[i] + adj[j] + noun[k] + extensions[l];
          console.log(domain);

          list.innerHTML += `<li>${domain}</li>`;

        }
      }
    }
  }
};