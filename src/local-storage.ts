/**
 * Паттерн фабрика - метод или фукнция которая создает нам разные обьекты.
 * Разница между функцией конструктор, она возвращает обьект строго конкретного типа
 * */


// декларативный вариант
/**
 * Декларативный вариант более яснее
 * */
class LSFactory {
    readonly namespace: string

    constructor(namespace: string) {
        this.namespace = namespace
    }

    private _getKey(key: string): string {
        return `[[${key}]] - ${this.namespace}`;
    }

    get(name: string): string | null {
        return localStorage.getItem(this._getKey(name));
    }

    set(name: string, value: string): void {
        localStorage.setItem(this._getKey(name), value);
    }

    remove(name: string): void {
        localStorage.remove(this._getKey(name));
    }

}

export default function factory (namespace: string) {
    return new LSFactory(namespace)
}

// export function factory(namespace: string) {
//     function getKey(key: string): string {
//         return `[[${key}]] - ${namespace}`;
//     }
//
//     return {
//         get(name: string): string | null {
//             return localStorage.getItem(getKey(name));
//         },
//         set(name: string, value: string): void {
//             localStorage.setItem(getKey(name), value);
//         },
//         remove(name: string): void {
//             localStorage.remove(getKey(name));
//         }
//     }
// }