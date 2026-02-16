import fs from 'fs'; 
import path from  'path'; 
import chalk from 'chalk';
import dotenv from 'dotenv';
dotenv.config();


// providers 
import * as OllamaProvider from './Providers/Ollama.js'
import * as GeminiProvider from './Providers/Gemini.js'

// config 

const OLLAMA_MODEL = 'codellama:7b'
const GEMINI_MODEL = 'gemini-3-flash-preview'

// which file to check and which not to 
const Allowed = ['.js', '.jsx', '.ts', '.tsx', '.html', '.css'];
const Restricted = ['node_modules', 'dist', 'build', '.git', '.vscode', 'out']; 

// Helper 

// listfile 
function listFile(directory){
    const result = []; 

    function scan(dir){
        const items = fs.readdirSync(dir);

        for(const item of items){
            if(Restricted.includes(item)){
                continue; 
            }

            const fullPath = path.join(dir , item);
            const stat = fs.statSync(fullPath); 

            if(stat.isDirectory()){
                scan(fullPath);

            }
            else if(stat.isFile()){
                if(Allowed.includes(path.extname(item))){
                    result.push(fullPath);
                }
            }
        }

    }
    scan(directory);
    return result; 


}

// Readfile 
function readFile(filePath){
    return fs.readFileSync(filePath, 'utf-8');
}


// write file 
function writeFile(filePath, content){
    fs.writeFileSync(filePath, content , 'utf-8');
}

// comparision 
function isSameCode(a , b){
    if(!a || !b){
        return true; 
    }

    return (
        a.trim() === b.trim() || 
        a.replace(/\s+/g, '') === b.replace(/\s+/g, '')
    );


}

// logger 
function log(msg , color = chalk.white){
    console.log(color(msg));
    
}


// main 
export async function reviewProject({
    folderPath, 
    provider = 'ollama',
    apiKey, 
    dryRun = false
}){
    if(!fs.existsSync(folderPath)){
        throw new Error(`Path does not exist: ${folderPath}`);
    }

    log('='.repeat(60) , chalk.gray)
    log('... AI is Reviewing ' , chalk.cyan.bold );
    log('='.repeat(60) , chalk.gray)

    // provider setup 
    let selectedProvider; 
    let selectModel; 

    if(provider === 'gemini' ){
        selectedProvider = GeminiProvider; 
        selectModel = GEMINI_MODEL; 

        log(`using Gemini (${selectModel})` , chalk.blue);

        if(selectedProvider.initialize){
            selectedProvider.initialize(apiKey);
        }
    }

    else{
        selectedProvider = OllamaProvider;
        selectModel = OLLAMA_MODEL; 

        log(`using Ollama (${selectModel})` , chalk.blue);

        if(selectedProvider.initialize){
            await selectedProvider.initialize();
        }

    }

    // scan file 
    log('\n Scanning files....' , chalk.cyan);
    const file = listFile(folderPath);
    log(`found ${file.length} file\n ` , chalk.magenta);

    let fixedFile = 0; 
    let nochangesCount = 0; 
    let errorCount =0 ; 


    // process  
    for(let i=0; i<file.length; i++){
        const filePath = file[i]; 
        const fileName = path.basename(filePath);

        log(`[${i+1}/${file.length}] searching... ${fileName} ` , chalk.yellow); 

        try {
            const originalCode = readFile(filePath)
            log('Reviewing....' , chalk.gray)

            const fixedCode = await selectedProvider.fixedCode(
                filePath,
                originalCode,
                selectModel
            );

            // no-change direction 
            if(
                !fixedCode || 
                fixedCode === 'No_CHANGES' ||
                isSameCode(originalCode,fixedCode)
            ){
                log('No chnages Needed' , chalk.gray)
                nochangesCount++;
                continue; 
            }

            if(selectedProvider.getDiffSummary){
                try{
                    const summary = 
                    await selectedProvider.getDiffSummary(
                        originalCode,
                        fixedCode,
                        filePath,
                        selectModel
                    );

                    log(`${summary.replace(/\n/g, ' ')}`, chalk.white)
                }
                catch{
                    //do nothing
                }
            }

            if(!dryRun){
                writeFile(filePath, fixedCode);
                log('Fixed & saved' , chalk.green);
            }
            else{
                log('would fix' , chalk.blue);
            }

            fixedFile++;


        } catch (error) {
            errorCount++;
            log(`Error" ${error.message}`, chalk.red);
        }
    }

    // report
    log('\n' + '═'.repeat(60), chalk.gray);
    log('📊 REVIEW COMPLETE', chalk.green.bold);
    log('═'.repeat(60), chalk.gray);
    log(`✅ Fixed: ${fixedFile}`, chalk.green);
    log(`✔ No changes: ${nochangesCount}`, chalk.gray);
    log(`❌ Errors: ${errorCount}`, chalk.red);
    log(`📁 Total: ${files.length}`, chalk.blue);
    log('═'.repeat(60), chalk.gray);
    
    return {
        total: file.length,
        fixed: fixedFile, 
        nochange: nochangesCount, 
        Error: errorCount 
    };

}


// run the reviewer 
if(process.argv[1].endsWith('Index.js')){
    const folder = process.argv[2] || './test-project';
    const provider = process.argv[3] || 'ollama';
    const apiKey = process.env.GEMINI_API_KEY; 

    reviewProject({
        folderPath: folder,
        provider,
        apiKey,
        dryRun: false
    }).catch(err => {
        console.error(chalk.red('error') , err.message);
    })
}



