import { promises as fs } from 'fs';
import path from 'path';

const queues = new Map();

function enqueue(filePath, task) {
    const prev = queues.get(filePath) || Promise.resolve();
    const next = prev.then(task).finally(() => {
        if (queues.get(filePath) === next) queues.delete(filePath);
    });
    queues.set(filePath, next);
    return next;
}

export function resolvePath(rel){
    return path.resolve(process.cwd(), rel);
}

export async function readJson(fileRelPath, fallback = {}){
    const filePath = resolvePath(fileRelPath);
    try{
        const raw = await fs.readFile(filePath, 'utf-8');
        return JSON.parse(raw || 'null') ?? fallback;

    }catch (err){
        if(err.code === 'ENOENT') return fallback;
        throw err;
    }
}

export function writeJsonAtomic(fileRelPath, data){
    const filePath = resolvePath(fileRelPath);
    const tempPath = filePath.replace(/\.json$/, '.tmp.json');

    return enqueue(filePath, async () => {
        await fs.mkdir(path.dirname(filePath), { recursive:true});
        const json = JSON.stringify(data, null, 2);
        await fs.writeFile(tempPath, json);
        await fs.rename(tempPath, filePath);
    });
}