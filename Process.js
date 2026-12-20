function processText() {
    let username = document.getElementById("username").value;
    let message = document.getElementById("message").value;
    let keyword = document.getElementById("keyword").value;

    let upper = username.toUpperCase();
    let lower = username.toLowerCase();
    let firstChar = username.charAt(0);
    let length1 = username.length;

    let position = message.indexOf(keyword);
    let found = message.includes(keyword);

    let output = `
        <h3>Username Analysis</h3>
        Uppercase: ${upper}<br>
        Lowercase: ${lower}<br>
        First Character: ${firstChar}<br>
        Length: ${length1}<br>

        <h3>Message Analysis</h3>
        Keyword Found: ${found}<br>
        Position: ${position >= 0 ? position : "Not Found"}
    `;

    document.getElementById("result").innerHTML = output;
}
