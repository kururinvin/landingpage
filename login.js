function login(){

    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    const usuariovalido = "Victor";
    const senhavalida = "vic123";

    if (user === usuariovalido && pass ===senhavalida){
        localStorage.setItem('auth',true);
        window.location.href ="home.html"
    } else{
        document.getElementById('msgerror').style.display = 'block'
    }
}