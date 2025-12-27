// const dateFormat = (date) => {
//     return new Date(date).toLocaleString("en-US", {
//         weekday: "long",
//         month: "short",
//         day: "numeric",
//         hour: "numeric",
//         minute: "numeric"
//     })
// }

// export default dateFormat;


const dateFormat = (date) => {
    const d = new Date(date);

    const weekday = d.toLocaleString("en-US", { weekday: "short" });
    const month = d.toLocaleString("en-US", { month: "long" });
    const day = d.toLocaleString("en-US", { day: "numeric" });
    const time = d.toLocaleString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    });

    return `${weekday}, ${month} ${day} at ${time}`;
};

export default dateFormat;


