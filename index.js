let homeScore = 0
let guestScore = 0

function add(points, team) {
    if (team === 'home') {
        homeScore += points
        document.getElementById('home-score').textContent = homeScore
    } else {
        guestScore += points
        document.getElementById('guest-score').textContent = guestScore
    }
}