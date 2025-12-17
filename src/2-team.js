// Problem 2: Composition - Team and Player
// Implement your Player and Team classes below

class Player {
    constructor(name, position, jerseyNumber) {
        this.name = name;
        this.position = position;
        this.jerseyNumber = jerseyNumber;
    }
}

class Team {
    #starters = [];
    #bench = [];
    constructor(name) {
        this.name = name;
    }

    get starters(){
        return this.#starters;
    }
    get bench(){
        return this.#bench;
    }

    addBenchPlayer(player) {
        this.#bench.push(player);
    }

    getPlayerCount() {
        return this.#starters.length + this.#bench.length;
    }

    moveToBench(name) {
        const player = this.#starters.find(player => player.name === name);
        if(player) {
            this.#bench.push(player);
            this.#starters.splice(this.#starters.indexOf(player), 1);
        }
        return Boolean(player);
    }

    moveToStarters(name) {
        const player = this.#bench.find(player => player.name === name);
        if(player) {
            this.#starters.push(player);
            this.#bench.splice(this.#bench.indexOf(player), 1);
        }
        return Boolean(player);
    }
}

module.exports = { Player, Team };

