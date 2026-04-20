function buscar(){

  fetch("https://discoveryprovider.audius.co/v1/tracks/trending?limit=15")
    .then(res => res.json())
    .then(data => {

      const grid = document.getElementById("grid");
      grid.innerHTML = "";

      data.data.forEach(track => {

        const img = track.artwork?.["150x150"] || "https://via.placeholder.com/150";

        const li = document.createElement("li");
        li.classList.add("card");

        li.innerHTML = `
          <img src="${img}">
          <h3>${track.title}</h3>
          <p>${track.user.name}</p>
        `;

        grid.appendChild(li);
      });
    })
    .catch(err => {
      console.log(err);
      document.getElementById("grid").innerHTML = "<p>Error cargando datos</p>";
    });
}


window.onload = buscar;