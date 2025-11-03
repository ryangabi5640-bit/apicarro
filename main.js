function pegarCodigo(){
  let codigo =   document.getElementById("codigo").value
  
  apiCarro(codigo)

}

async function apiCarro(codigo){
    fetch("https://api.invertexto.com/v1/fipe/brands/1?token=22641|2NmiZfV4OEfPITOqg1xbeITt8sFGumH3")
  .then(res => res.json()).then(data => {
console.log(data)
console.log(data[codigo].brand)
document.getElementById("marca").innerHTML = data[codigo].brand
  })

  
}



