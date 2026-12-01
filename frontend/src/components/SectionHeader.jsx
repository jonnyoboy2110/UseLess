export default function SectionHeader({ eyebrow, title, text, align = 'left', as: Tag = 'h2', children }) {
  return (
    <div className={`section-header section-header--${align}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      {title && <Tag className="section-header__title">{title}</Tag>}
      {text && <p className="lead">{text}</p>}
      {children}
    </div>
  );
}
