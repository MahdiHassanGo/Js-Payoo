function getInputValueById(id) {
    const inputElement = document.getElementById(id);
    const inputValue = parseFloat(inputElement.value);
    return inputValue;
}