const params = new URLSearchParams(window.location.search);
const club = params.get('club');

if (club) {
    const checkbox = document.getElementById(club);

    if (checkbox && checkbox.type === 'checkbox') {
        checkbox.checked = true;
    }
}