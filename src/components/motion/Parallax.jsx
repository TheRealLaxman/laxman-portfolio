export function Parallax({
  as: Tag = 'div',
  speed = 0.12,
  children,
  className = '',
  ...rest
}) {
  return (
    <Tag
      data-scroll
      data-scroll-speed={speed}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}
