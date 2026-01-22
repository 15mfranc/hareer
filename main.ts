input.onButtonPressed(Button.A, function () {
    music.play(music.stringPlayable("C C5 C C5 C C5 C C5 ", 347), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(67)
})
basic.showLeds(`
    # # . # #
    # . . . #
    . . # . #
    # . . . #
    # # # # #
    `)
