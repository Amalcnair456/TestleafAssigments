

const browserName = 'Chrome';
function getBrowserName(browserName) {
    if (browserName === 'Chrome') {
        console.log('You are using Chrome');
        var browserName = 'Chrome Browser';

    
}else{
console.log('You are not using Chrome');
}
console.log(`the browser is ${browserName}`);
}

getBrowserName(browserName);
