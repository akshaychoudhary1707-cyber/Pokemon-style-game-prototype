const AmberplayerImage = new Image()
AmberplayerImage.src = "./Amber (Player).png"

const LepidowildImage = new Image()
LepidowildImage.src = "./Lepido (Wild).png"

const monsters = {
    Amber: {
        position: {
            x: 570,
            y: 600
        },
        image: AmberplayerImage,
        frames:{
            max: 4
        },
        animate: true,
        name: 'Amber',
        attacks: [attacks.Fireball,attacks.Flame,attacks.Tackle,attacks.Explosion]
    },
    Lepido:{
        position: {
            x: 1280,
            y: 200
        },
        image: LepidowildImage,
        frames:{
            max: 4
        },
        animate: true,
        isEnemy: true,
        name: 'Lepido',
        attacks: [attacks.Razor_Leaf,attacks.Tackle]
    }
}