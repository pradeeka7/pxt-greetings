//% block="Greeting Tools"
//% color=#5C2D91
//% groups=['Greetings', 'Name Tools']
namespace greetings {

    //% block="show hello"
    //% weight=100
    //% group="Greetings"
    export function showHello(): void {
        basic.showString("Hello")
    }

    /**
     * Displays a greeting on the LED display.
     * @param name the name to include in the greeting
     * @param interval the scroll delay in milliseconds
     * @param showHappyIcon whether to show a happy icon before the greeting
     */
    //% block="say hello to $name scroll delay (ms) $interval happy icon $showHappyIcon"
    //% name.defl="Emma"
    //% interval.defl=150
    //% showHappyIcon.defl=true
    //% weight=90
    //% group="Greetings"
    //% help=github:pxt-greetings/docs/hello-user
    export function helloUser(
        name: string,
        interval: number,
        showHappyIcon: boolean
    ): void {
        if (showHappyIcon) {
            basic.showIcon(IconNames.Happy)
        }

        basic.showString("Hello, " + name + "!", interval)
    }

    //% block="birthday greeting with age $age"
    //% weight=80
    //% group="Greetings"
    export function birthdayGreeting(age: number): string {
        return "Happy birthday! You are " + age + " years old."
    }

    //% block="length of name $name"
    //% weight=70
    //% group="Name Tools"
    export function nameLength(name: string): number {
        return name.length
    }

    //% block="is $name a long name"
    //% weight=60
    //% group="Name Tools"
    //% advanced=true
    export function isLongName(name: string): boolean {
        return name.length > 5
    }

}