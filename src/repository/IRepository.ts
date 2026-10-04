/**
 * Represents the unique identifier of an item stored in a repository.
 */
export type id = string;

/**
 * Defines asynchronous CRUD operations for a repository of items of type `T`.
 *
 * Implementations should reject with `ItemNotFoundException` when an operation
 * targets an item that does not exist.
 *
 * @typeParam T - The type of item managed by the repository.
 * 
 */
/**
 * Defines asynchronous setup required before a repository can be used.
 *
 * Implementations must establish their underlying storage connection and
 * create every required table or other storage structure when it is missing.
 *
 * @throws {InitializationException} If the connection cannot be created or
 * the required storage structures cannot be initialized.
 */
export interface ID{
    getId():id;

}

export interface Initializable {

    /**
     * Connects to the repository's storage and initializes its required tables.
     *
     * @returns A promise that resolves after the repository is ready for use.
     * @throws {InitializationException} If repository initialization fails.
     */
    init(): Promise<void>;
}
export interface IRepository<T extends ID > {
    /**
     * Stores a new item.
     *
     * @param item - The item to create.
     * @returns A promise resolving to the identifier assigned to the item.
     */
    create(item: T): Promise<id>;

    /**
     * Retrieves one item by identifier.
     *
     * @param id - The identifier of the item to retrieve.
     * @returns A promise resolving to the stored item.
     * @throws {ItemNotFoundException} If no item has the supplied identifier.
     */
    get(id: id): Promise<T>;

    /**
     * Retrieves every stored item.
     *
     * @returns A promise resolving to an empty array when no items exist.
     */
    getAll(): Promise<T[]>;

    /**
     * Replaces an existing item with the supplied item.
     *
     * @param item - The item containing the updated values.
     * @throws {ItemNotFoundException} If the item does not exist.
     * @throws{InvalidItemException} thrown when item is invalid
     */
    update(item: T): Promise<void>;

    /**
     * Removes an existing item.
     *
     * @param id - The identifier of the item to remove.
     * @throws {ItemNotFoundException} If the item does not exist.
     */
    delete(id: id): Promise<void>;
}
export interface InitializableRepository<T extends ID> extends IRepository<T>,Initializable{

}
