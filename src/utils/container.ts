export class Container {
    private static instance = new Map<string, any>();

    static register(name: string, instance: any) {
        this.instance.set(name, instance);
    }

    static resolve<T>(name: string): T {
        const instance = this.instance.get(name);
        if (!instance) {
            throw new Error(`Instance ${name} not found`);
        }
        return instance;
    }
}