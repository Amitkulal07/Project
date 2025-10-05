
function openResume(fileName) {
    console.log(`Attempting to open resume: ${fileName}`);

    if (fileName) {
        window.open(fileName, "_blank");
    } else {
        console.error("Resume file name is missing.");

    }
}


document.addEventListener('DOMContentLoaded', () => {


    const targetSection = document.getElementById('interns-container');

    if (targetSection) {

        const viewProfilesButton = document.querySelector('.btn-primary');

        if (viewProfilesButton) {
            viewProfilesButton.addEventListener('click', (event) => {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });

                console.log("Smooth scroll initiated to Intern Profiles by CTA button.");
            });
        }


        const profilesNavLink = Array.from(document.querySelectorAll('.navbar a')).find(a => a.textContent === 'Profiles');

        if (profilesNavLink) {
            profilesNavLink.addEventListener('click', (event) => {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });

                console.log("Smooth scroll initiated by Profiles navigation link.");
            });
        }

    } else {
        console.warn("Target section '#interns-container' not found. Scrolling disabled.");
    }



    window.openResume = openResume;

    console.log("Website JavaScript loaded and listeners attached.");
});
