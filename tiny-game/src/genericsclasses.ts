/*
function getFirst<T>(items: T[]): T | undefined {
    return items[0];
}

T basically means:

"I don't know the type yet. The caller will determine it."
*/

/*
public class Player
{
    public string Name { get; }
    private int health;

    public Player(string name, int health)
    {
        Name = name;
        this.health = health;
    }

    public void TakeDamage(int damage)
    {
        health -= damage;
    }
}*/
// same as
class Player {
    public name: string;
    private health: number;

    constructor(name: string, health: number) {
        this.name = name;
        this.health = health;
    }

    takeDamage(damage: number): void {
        this.health -= damage;
    }
}

/*
One important web-game architecture point

Don't automatically turn everything into inheritance:

GameObject
   ↓
Character
   ↓
Enemy
   ↓
FlyingEnemy
   ↓
FlyingShootingEnemy...

Composition often scales better:

class Enemy {
    constructor(
        private movement: MovementBehaviour,
        private attack: AttackBehaviour
    ) {}
}

This should already be familiar from Unity's component model.
*/

class HealthComponent {
    private health: number;

    constructor(health: number) {
        // ?
        this.health = health;
    }

    takeDamage(amount: number): void {
        // subtract amount
        this.health -= amount;
        // health must NEVER go below 0
        if (this.health < 0) this.health = 0;
    }

    isDead(): boolean {
        // ?
        return this.health <= 0;
    }

    getHealth(): number {
        // ?
        return this.health;
    }
}
const health = new HealthComponent(100);

health.takeDamage(30);
console.log(health.getHealth()); // 70

health.takeDamage(500);
console.log(health.getHealth()); // 0
console.log(health.isDead());    // true