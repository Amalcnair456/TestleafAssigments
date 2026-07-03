function launchBrowser(browser) {
    if (browser === 'Chrome'){
        console.log('Launching Chrome browser');
        return browser;
    }else{
        console.log('Other Browsers');


    }
}

function runTest(testType){
    switch (testType){
       case 'smoke test':
           console.log('running smoke test');
           break;
           
       case 'regression test':
        console.log('running regression test');
        break;
        
        case 'sanity test':
            console.log('running sanity test');
            break;

     default:
        console.log('running other test');
        break;
    }
}

launchBrowser('Firefox');
runTest('smoke test');

