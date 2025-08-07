document.addEventListener('DOMContentLoaded', function() {
    const name = document.querySelector('#name');
    const userName = document.querySelector('#username');
    const repor = document.querySelector('#repor');
    const followers = document.querySelector('#followers');
    const followeing = document.querySelector('#following');
    const link = document.querySelector('#link');
    const avatar = document.querySelector('#avatar');

    fetch('https://api.github.com/users/GraveBuzz')
    .then(function(res){
        return res.json();
    })
    .then(function(json) {
        avatar.src = json.avatar_url
        name.innerText = json.name;
        userName.innerText = json.login;
        repor.innerText = json.public_repos;
        followers.innerText = json.followers;
        followeing.innerText =json.following;
        link.href = json.html_url;
    })
})