function confirmar() {
    let id = document.getElementById("idade")
    let res = document.getElementById("res")
    let vel = Number(id.value)

    if(res && vel >= 18){
        res.innerHTML = `Maior de idade`
    } else {
        res.innerHTML = `Menor de idade`
    }
}