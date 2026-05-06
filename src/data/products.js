export const topSellingData = [
    { id:1,brand: "Maggi", name: "Madhur Pure & Hygienic Sulphurless Sugar...", price: "$0.48" },
    { id:2,brand: "Veggies", name: "Bhindi / Lady's Finger", price: "$0.89" },
    { id:3,brand: "Haldiram's", name: "Haldiram's Samosa 200g", price: "$2.56" },
    { id:4,brand: "Veenas", name: "Veenas Idli Rice", price: "$2.48" },
    { id:5,brand: "Parle", name: "Parle-premium-rusk", price: "$2.99" }
];
// We simulate a real API call using a Promise and setTimeout
export const fetchTopSelling = () => {
    return new Promise((resolve) => { setTimeout(() => {resolve(topSellingData);}, 1000); });
    // Wait 1.5 seconds before returning the data
};