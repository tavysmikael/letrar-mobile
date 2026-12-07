export type SqlValue = string | number | null;

export interface Connection {
  execAsync(sql: string): Promise<void>;
  runAsync(sql: string, ...parameters: SqlValue[]): Promise<unknown>;
  getFirstAsync<T>(sql: string, ...parameters: SqlValue[]): Promise<T | null>;
}

export interface Database extends Connection {
  withExclusiveTransactionAsync(
    task: (transaction: Connection) => Promise<void>,
  ): Promise<void>;
}
