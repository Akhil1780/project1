if (localStorage.getItem('isloggedIN') !== 'true'){
    window.location.href ='index.html';

}
function logout(){
    localStorage.removeItem('isloggedIN');
    window.location.href ='index.html'; 
}