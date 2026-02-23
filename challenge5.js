function inverserTableau(tab) {
    let table = 0;
    for(let i =tab.length -1 ;i>= 0;i--){
        tab.push(tab[i]);
    }
    return tab;
}