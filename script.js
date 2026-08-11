/* ================= PAGE NAVIGATION ================= */

function showPage(pageId, element) {

    // Hide all pages
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active-page");
    });

    // Show selected page
    document.getElementById(pageId).classList.add("active-page");

    // Remove active class
    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
    });

    // Add active class
    if (element) {
        element.classList.add("active");
    }

    // Update title
    const titles = {

        dashboard: [
            "Dashboard",
            "Smart crop-residue management overview"
        ],

        risk: [
            "AI Risk Prediction",
            "Predict and prevent crop-residue burning"
        ],

        pickup: [
            "Pickup Management",
            "Manage farmer residue collection requests"
        ],

        collectors: [
            "Collectors",
            "Track verified residue collection vehicles"
        ],

        buyers: [
            "Buyers & End Use",
            "AI-powered residue-to-market matching"
        ],

        payments: [
            "Payments",
            "Track farmer earnings from crop residue"
        ],

        impact: [
            "Environmental Impact",
            "Measure AgriShield's environmental contribution"
        ]

    };

    document.getElementById("pageTitle").textContent =
        titles[pageId][0];

    document.getElementById("pageSubtitle").textContent =
        titles[pageId][1];

    // Close mobile sidebar
    document.querySelector(".sidebar").classList.remove("mobile-open");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* ================= SIDEBAR ================= */

function toggleSidebar() {

    document
        .querySelector(".sidebar")
        .classList.toggle("mobile-open");

}


/* ================= PICKUP MODAL ================= */

function openPickupModal() {

    document
        .getElementById("pickupModal")
        .classList.add("show");

}


function closePickupModal() {

    document
        .getElementById("pickupModal")
        .classList.remove("show");

}


function submitPickup() {

    alert(
        "Pickup request submitted successfully!\n\nSearching for the nearest verified collector..."
    );

    closePickupModal();

}


/* ================= RISK CHART ================= */

const ctx = document
    .getElementById("riskChart")
    .getContext("2d");

new Chart(ctx, {

    type: "line",

    data: {

        labels: [
            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat",
            "Sun"
        ],

        datasets: [

            {
                label: "High-Risk Fields",

                data: [
                    76,
                    89,
                    84,
                    105,
                    98,
                    118,
                    128
                ],

                borderWidth: 3,

                tension: .4,

                fill: true
            },

            {
                label: "Collected Fields",

                data: [
                    30,
                    42,
                    45,
                    58,
                    65,
                    76,
                    82
                ],

                borderWidth: 2,

                tension: .4,

                fill: false
            }

        ]

    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {

            legend: {
                position: "bottom",

                labels: {
                    font: {
                        size: 10
                    }
                }
            }

        },

        scales: {

            y: {
                beginAtZero: true,

                grid: {
                    color: "#edf1ee"
                },

                ticks: {
                    font: {
                        size: 9
                    }
                }

            },

            x: {

                grid: {
                    display: false
                },

                ticks: {
                    font: {
                        size: 9
                    }
                }

            }

        }

    }

});