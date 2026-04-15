'use client'

export function HomePageOverlays() {
  return (
    <>
      <div
        className="absolute inset-0 -z-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent, transparent 2px, #f3f4f6 2px, #f3f4f6 4px)",
        }}
      />
    </>
  );
}