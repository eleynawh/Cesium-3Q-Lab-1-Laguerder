const C = 299780000;

function calculateRelativisticKineticEnergy(){
    let velocity = Number(document.getElementById("input-velocity").value);
    let mass = Number(document.getElementById("input-mass").value);

    let k = mass*(C**2)/(Math.sqrt(1/1-(velocity**2/C**2)));
    let answer = `The Relativistic Kinetic Energy is ${k}`;

    document.getElementById("result-relativistickineticenergy").innerText = answer;
}