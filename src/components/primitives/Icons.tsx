import styles from "./Icons.module.css";

const rotation = { right: 0, "up-right": -45, up: -90, down: 90, left: 180 } as const;

export function ArrowIcon({ direction = "right", size = 16 }: { direction?: keyof typeof rotation; size?: number }) {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 16 16"
      width={size}
      height={size}
      aria-hidden="true"
      style={{ rotate: `${rotation[direction]}deg` }}
    >
      <path d="M2.5 8h10M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A green tick, for something that passed. */
export function CheckIcon() {
  return (
    <svg className={styles.icon} width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12.5l5.5 5.5L20 7" fill="none" stroke="#1f7a45" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
