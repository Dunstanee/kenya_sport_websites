export default function FigureImage({
  src,
  alt,
  className = '',
  aspect = 'aspect-[16/10]',
  imgClassName = '',
  caption,
  priority = false,
}) {
  return (
    <figure className={className}>
      <div className={`overflow-hidden rounded-xl bg-mist ${aspect}`}>
        <img
          src={src}
          alt={alt}
          className={`h-full w-full object-cover ${imgClassName}`}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : undefined}
        />
      </div>
      {caption ? (
        <figcaption className="mt-2 text-xs leading-snug text-ink/50">{caption}</figcaption>
      ) : null}
    </figure>
  )
}
