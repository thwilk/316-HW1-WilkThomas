import { jsTPS_Transaction } from '../../jstps/index.js'

/**
 * Edit
 * 
 * This class represents a transaction that works with drag
 * and drop. It will be managed by the transaction stack.
 * 
 * @author THOMAS WILK
 */
export default class EditSong_Transaction extends jsTPS_Transaction {
    /**
     * Initializes this object such that it can both do and undo the transaction
     * 
     * @param {PlaylisterModel} initModel The M in MVC for this app
     * @param {number} initIndex The index of where the song is to be created in the playlist
     * @param {PlaylistSongPrototype} initSong The created song.
     */
    constructor(initModel, initOldSong, initNewSong, initPlaylistIndex, initSongIndex ) {
    super();
        this.model = initModel;
        this.oldSong = initOldSong;
        this.newSong = initNewSong;
        this.playlistIndex = initPlaylistIndex;
        this.SongIndex = initSongIndex;
    }

    /**
     * Executed when this transaction is first done or redone.
     */
    doTransaction() {
        this.model.editSong(this.playlistIndex, this.SongIndex, this.newSong);
    }

    /**
     * Executed when this transaction is undone.
     */
    undoTransaction() {
        this.model.editSong(this.playlistIndex, this.SongIndex, this.oldSong);
    }
}


// Needs the song edits,
// needs to know which plalist and which song index.