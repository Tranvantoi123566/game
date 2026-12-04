levels.push(
  {
    name: 'advanced justify-content space-evenly',
    instructions: {
      en: '<p><code>justify-content</code> has one more value the original levels do not cover: <code>space-evenly</code>. It puts equal space before the first item, between items, and after the last item.</p><p>Use it so the three frogs sit evenly across the pond.</p>',
      vi: '<p><code>justify-content</code> còn một giá trị mà các màn gốc chưa dạy: <code>space-evenly</code>. Nó chia đều khoảng trống trước item đầu, giữa các item và sau item cuối.</p><p>Hãy dùng nó để ba chú ếch nằm đều trên ao.</p>'
    },
    board: 'gyr',
    style: { 'justify-content': 'space-evenly' },
    before: "#pond {\n  display: flex;\n",
    after: "}"
  },
  {
    name: 'advanced align-content space-evenly',
    instructions: {
      en: '<p><code>align-content: space-evenly</code> spreads flex lines with equal space above the first line, between lines, and below the last line.</p><p>The pond already wraps into three lines of five frogs. Distribute those lines evenly down the cross axis.</p>',
      vi: '<p><code>align-content: space-evenly</code> chia đều khoảng trống phía trên dòng đầu, giữa các dòng và dưới dòng cuối.</p><p>Ao đã xuống thành ba dòng, mỗi dòng năm chú ếch. Hãy phân bố đều các dòng theo trục phụ.</p>'
    },
    board: 'ggggggggggggggg',
    classes: { '#pond, #background': 'wrap' },
    style: { 'align-content': 'space-evenly' },
    before: "#pond {\n  display: flex;\n  flex-wrap: wrap;\n",
    after: "}"
  },
  {
    name: 'advanced gap shorthand',
    instructions: {
      en: '<p><code>gap</code> is a shorthand for the space between items. A single value sets both the row gap and the column gap, while two values set the row gap first and the column gap second.</p><p>Start with one value to see both axes move, then try <code>1em 2em</code> to give columns more room than rows.</p>',
      vi: '<p><code>gap</code> là shorthand cho khoảng cách giữa các item. Một giá trị áp dụng cho cả hàng lẫn cột, còn hai giá trị đặt khoảng cách hàng trước, cột sau.</p><p>Thử một giá trị trước để thấy cả hai chiều thay đổi, rồi thử <code>1em 2em</code> để cột rộng hơn hàng.</p>'
    },
    board: 'gyrgyr',
    classes: { '#pond, #background': 'wrap' },
    style: { gap: '1em' },
    before: "#pond {\n  display: flex;\n  flex-wrap: wrap;\n",
    after: "}"
  },
  {
    name: 'advanced column-gap only',
    instructions: {
      en: '<p><code>column-gap</code> is not a shorthand: it changes only the gap along the row and leaves the row gap at zero.</p><p>Six frogs wrap into two rows. Match the lilypads with a <code>2em</code> column gap and no row gap.</p>',
      vi: '<p><code>column-gap</code> không phải shorthand: nó chỉ đổi khoảng cách theo hàng, còn khoảng cách hàng vẫn bằng 0.</p><p>Sáu chú ếch xuống thành hai hàng. Hãy dùng <code>column-gap: 2em</code> và không đặt row gap để khớp lá sen.</p>'
    },
    board: 'gyrgyr',
    classes: { '#pond, #background': 'wrap' },
    style: { 'column-gap': '2em' },
    before: "#pond {\n  display: flex;\n  flex-wrap: wrap;\n",
    after: "}"
  },
  {
    name: 'advanced row-gap only',
    instructions: {
      en: '<p><code>row-gap</code> changes only the spacing between flex lines. It needs a wrapping container to have any effect.</p><p>The pond wraps into two lines of five frogs. Add a <code>1em</code> row gap.</p>',
      vi: '<p><code>row-gap</code> chỉ đổi khoảng cách giữa các dòng flex. Nó cần hộp chứa có xuống dòng mới có tác dụng.</p><p>Ao xuống thành hai dòng, mỗi dòng năm chú ếch. Hãy thêm row gap <code>1em</code>.</p>'
    },
    board: 'gyrgyrgyrg',
    classes: { '#pond, #background': 'wrap' },
    style: { 'row-gap': '1em' },
    before: "#pond {\n  display: flex;\n  flex-wrap: wrap;\n",
    after: "}"
  },
  {
    name: 'advanced flex-basis',
    instructions: {
      en: '<p><code>flex-basis</code> sets an item’s starting size along the main axis. It is not the final size; growing and shrinking still apply afterwards.</p><p>Give only the green frog a <code>40%</code> basis. Red keeps its default width, so it starts at 40% of the row.</p>',
      vi: '<p><code>flex-basis</code> đặt kích thước ban đầu của item theo trục chính. Đây chưa phải kích thước cuối cùng; việc giãn và co vẫn áp dụng sau đó.</p><p>Chỉ cho ếch xanh <code>flex-basis: 40%</code>. Ếch đỏ giữ chiều rộng mặc định nên bắt đầu tại mốc 40% của hàng.</p>'
    },
    board: 'gr',
    selector: '> .green',
    style: { 'flex-basis': '40%' },
    before: "#pond {\n  display: flex;\n}\n\n.green {\n",
    after: "}"
  },
  {
    name: 'advanced flex-grow ratio',
    instructions: {
      en: '<p><code>flex-grow</code> shares free space in proportion. Two items with grow 2 and 1 split that space 2:1, so the first grows twice as much.</p><p>All three frogs start at <code>flex-basis: 0</code> with grow 1. Give green grow 2 so it becomes twice as wide as the others.</p>',
      vi: '<p><code>flex-grow</code> chia phần trống theo tỉ lệ. Hai item có grow 2 và 1 chia phần trống theo tỉ lệ 2:1, nên item đầu giãn gấp đôi.</p><p>Cả ba ếch bắt đầu với <code>flex-basis: 0</code> và grow 1. Cho ếch xanh grow 2 để nó rộng gấp đôi hai chú kia.</p>'
    },
    board: 'gyr',
    classes: { '#pond, #background': 'advanced-basis-0 advanced-grow-1' },
    selector: '> .green',
    style: { 'flex-grow': '2' },
    before: "#pond > * {\n  flex-basis: 0;\n  flex-grow: 1;\n}\n\n.green {\n",
    after: "}"
  },
  {
    name: 'advanced flex-shrink',
    instructions: {
      en: '<p><code>flex-shrink</code> controls how much an item gives up when the row overflows. The default is 1; <code>0</code> means “do not shrink”.</p><p>All three frogs start at a 60% basis, so they overflow. Stop only the green frog from shrinking.</p>',
      vi: '<p><code>flex-shrink</code> quyết định item nhường bao nhiêu khi hàng bị tràn. Mặc định là 1; <code>0</code> nghĩa là "không co lại".</p><p>Cả ba ếch có basis 60% nên bị tràn. Chỉ ngăn ếch xanh co lại.</p>'
    },
    board: 'gyr',
    classes: { '#pond, #background': 'advanced-shrink' },
    selector: '> .green',
    style: { 'flex-shrink': '0' },
    before: "#pond > * {\n  flex-basis: 60%;\n}\n\n.green {\n",
    after: "}"
  },
  {
    name: 'advanced flex one',
    instructions: {
      en: '<p><code>flex</code> is shorthand for grow, shrink, and basis. The single value <code>1</code> expands to <code>1 1 0%</code>, the common “fill the free space” setting. Writing <code>flex-grow: 1</code> here gives the same result, which is exactly why the shorthand exists.</p><p>Set <code>flex: 1</code> on the green frog so it takes the whole free space and red is pushed to its pad.</p>',
      vi: '<p><code>flex</code> là shorthand của grow, shrink và basis. Giá trị đơn <code>1</code> tương đương <code>1 1 0%</code>, cách viết phổ biến để "lấp đầy phần trống". Ở đây viết <code>flex-grow: 1</code> cũng cho kết quả y hệt — đó chính là lý do shorthand này tồn tại.</p><p>Đặt <code>flex: 1</code> cho ếch xanh để nó chiếm hết phần trống, đẩy ếch đỏ tới lá sen.</p>'
    },
    board: 'gr',
    selector: '> .green',
    style: { flex: '1' },
    before: "#pond {\n  display: flex;\n}\n\n.green {\n",
    after: "}"
  },
  {
    name: 'advanced flex none',
    instructions: {
      en: '<p><code>flex: none</code> expands to <code>0 0 auto</code>: never grow, never shrink, and size from the width. It is the opposite of <code>flex: 1</code>.</p><p>Every frog starts at a 60% basis and would be squeezed. Apply <code>flex: none</code> so each keeps its normal width.</p>',
      vi: '<p><code>flex: none</code> tương đương <code>0 0 auto</code>: không giãn, không co, kích thước lấy theo width. Đây là điều ngược lại với <code>flex: 1</code>.</p><p>Mỗi ếch có basis 60% nên sẽ bị co. Áp dụng <code>flex: none</code> để mỗi chú giữ chiều rộng thường.</p>'
    },
    board: 'gyr',
    classes: { '#pond, #background': 'advanced-shrink' },
    selector: '> *',
    style: { flex: 'none' },
    before: "#pond > * {\n  flex-basis: 60%;\n}\n\n#pond > * {\n",
    after: "}"
  },
  {
    name: 'advanced full width basis',
    instructions: {
      en: '<p>A <code>flex-basis</code> of <code>100%</code> fills the entire row. Combined with wrapping, this forces each item onto its own line without using column direction.</p><p>Give every frog a 100% basis so the three of them stack vertically.</p>',
      vi: '<p><code>flex-basis</code> bằng <code>100%</code> chiếm trọn cả hàng. Kết hợp với wrap, mỗi item bị đẩy sang hàng riêng mà không cần đổi hướng cột.</p><p>Đặt basis 100% cho tất cả ếch để ba chú xếp thành ba hàng dọc.</p>'
    },
    board: 'gyr',
    classes: { '#pond, #background': 'wrap' },
    selector: '> *',
    style: { 'flex-basis': '100%' },
    before: "#pond {\n  display: flex;\n  flex-wrap: wrap;\n}\n\n#pond > * {\n",
    after: "}"
  },
  {
    name: 'advanced min-width floor',
    instructions: {
      en: '<p><code>min-width</code> sets a floor that shrinking cannot cross. Shrinking is a preference; the minimum size wins.</p><p>Three frogs start at a 60% basis. Give the green frog a <code>50%</code> minimum so it stops shrinking there.</p>',
      vi: '<p><code>min-width</code> đặt mức sàn mà việc co không thể vượt qua. Co chỉ là mong muốn; kích thước tối thiểu thắng.</p><p>Ba chú ếch có basis 60%. Cho ếch xanh <code>min-width: 50%</code> để nó ngừng co tại mức đó.</p>'
    },
    board: 'gyr',
    classes: { '#pond, #background': 'advanced-shrink' },
    selector: '> .green',
    style: { 'min-width': '50%' },
    before: "#pond > * {\n  flex-basis: 60%;\n}\n\n.green {\n",
    after: "}"
  },
  {
    name: 'advanced auto margin',
    instructions: {
      en: '<p>Inside a flex container, an <code>auto</code> margin absorbs free space. This pushes items apart without touching <code>justify-content</code>.</p><p>Give the green frog an <code>auto</code> right margin so the red frog is pushed to the right edge.</p>',
      vi: '<p>Bên trong flex container, margin <code>auto</code> nhận phần không gian trống. Nhờ đó có thể đẩy các item ra xa nhau mà không cần đổi <code>justify-content</code>.</p><p>Cho ếch xanh margin phải <code>auto</code> để ếch đỏ bị đẩy ra sát mép phải.</p>'
    },
    board: 'gr',
    selector: '> .green',
    style: { 'margin-right': 'auto' },
    before: "#pond {\n  display: flex;\n}\n\n.green {\n",
    after: "}"
  },
  {
    name: 'advanced review',
    instructions: {
      en: '<p>Review the advanced set in one puzzle. Every property here changes a different axis or a different sizing rule.</p><p>Six frogs wrap into two rows. Set <code>gap</code> to <code>1em</code> rows and <code>2em</code> columns, spread each row with <code>justify-content: space-evenly</code>, and centre both lines with <code>align-content: center</code>.</p>',
      vi: '<p>Ôn lại cả bộ nâng cao trong một câu đố. Mỗi thuộc tính ở đây tác động lên một trục hoặc một quy tắc kích thước khác nhau.</p><p>Sáu chú ếch xuống thành hai hàng. Đặt <code>gap</code> thành <code>1em 2em</code>, dàn đều mỗi hàng bằng <code>justify-content: space-evenly</code> và căn giữa hai dòng bằng <code>align-content: center</code>.</p>'
    },
    board: 'gyrgyr',
    classes: { '#pond, #background': 'wrap' },
    style: { gap: '1em 2em', 'justify-content': 'space-evenly', 'align-content': 'center' },
    before: "#pond {\n  display: flex;\n  flex-wrap: wrap;\n",
    after: "}"
  }
);
