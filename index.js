const buttonQuote = document.querySelector(".get-quote");
const textQuote = document.querySelector(".quote-text");

const quotes = [
    {text: "The real world is messy. It's unpredictable. It's full of surprises."},
    {text: "We're all just stories in the end."},
    {text: "The thing about technology is, it can make us better, or it can make us worse."},
    {text: "Everyone’s watching, but no one’s really seeing."},
    {text: "Sometimes the mirror shows more than you want to see."},
    {text: "It's a black mirror, reflecting the darkest parts of ourselves."},
    {text: "Reality is what we make it, and tech just changes the rules."},
    {text: "Humans are messy. Tech is neat. That's the problem."},
    {text: "What we create can create us back."},
    {text: "A little curiosity can be dangerous in the wrong hands."},
    {text: "We all have screens in front of us, but what are we really looking at?"},
    {text: "Technology doesn’t care about your morals."},
    {text: "The future isn’t coming. It’s already here."},
    {text: "People like being watched… until it’s them."},
    {text: "You can design the perfect world, but can you design the perfect human?"},
    {text: "The more connected we are, the lonelier we feel."}
]

buttonQuote.addEventListener("click", () => {
    let randomIndex = Math.floor(Math.random() * quotes.length);
    let randomQuote = quotes[randomIndex];
    textQuote.innerHTML = `${randomQuote.text} <br> - <i>Black Mirror</i>`;
})