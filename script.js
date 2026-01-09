function goTo(pageId) {
  document.querySelectorAll('.page').forEach(p =>
    p.classList.remove('active')
  );

  const next = document.getElementById(pageId);
  if (next) next.classList.add('active');
}
