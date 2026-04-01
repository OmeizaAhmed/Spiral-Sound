import sqlite from 'sqlite3';
import { open } from 'sqlite';
import path from 'node:path'; 

export async function getDBConnection() {
    const db = await open({
        filename: path.join('database.db'),
        driver: sqlite.Database
    });
    return db;
}