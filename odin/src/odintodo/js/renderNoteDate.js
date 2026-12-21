export default function renderNoteDate(container, dateAdded) {
	const dateText = String(dateAdded ?? "");
	// Older saved dates contain a superscript ordinal. Rebuild only that
	// formatting with DOM nodes; never interpret the saved string as HTML.
	const ordinalDate = dateText.match(/^(.*?)<sup>(st|nd|rd|th)<\/sup>(.*)$/s);
	if (!ordinalDate) {
		container.textContent = `Added on: ${dateText}`;
		return;
	}
	const ordinal = document.createElement("sup");
	ordinal.textContent = ordinalDate[2];
	container.replaceChildren(`Added on: ${ordinalDate[1]}`, ordinal, ordinalDate[3]);
}
